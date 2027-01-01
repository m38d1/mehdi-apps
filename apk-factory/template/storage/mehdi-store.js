/* ==========================================================================
   mehdi-store.js — ذخیره‌سازی آفلاین پایدار برای APKهای mehdi-apps
   --------------------------------------------------------------------------
   • بدون هیچ وابستگی خارجی؛ IndexedDB با API سادهٔ key/value + collection
   • مهاجرت خودکار و یک‌بارهٔ داده‌های قبلی از localStorage به IndexedDB
   • fallback امن به localStorage (و در نهایت حافظهٔ موقت) اگر IndexedDB در
     دسترس/مسدود باشد (حالت ناشناس، WebView قدیمی، خطای باز شدن DB)
   • APIهای exportSnapshot/importSnapshot برای پشتیبان‌گیری و همگام‌سازی اختیاری
   • آداپتور SQLite اختیاری (stub) برای دیتاست‌های سنگین — راهنما در README کنار همین فایل

   استفادهٔ سریع:
     await MehdiStore.set('budget', { month: 1405_10, amount: 12000000 });
     const b = await MehdiStore.get('budget', null);
     const tx = MehdiStore.collection('transactions');
     await tx.put({ id: 't1', amount: 45000, title: 'نان' });
     const all = await tx.list();

   مقدارها با structured clone در IndexedDB ذخیره می‌شوند؛ برای snapshot باید JSON-safe باشند.
   ========================================================================== */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';
  var PREFIX_KV = 'kv\u0000';
  var PREFIX_COL = 'col\u0000';
  var PREFIX_META = 'meta\u0000';
  var MIGRATION_META_KEY = PREFIX_META + 'lsMigration:v1';

  function safeGetStorage() {
    try {
      var ls = global.localStorage;
      if (!ls) return null;
      var k = '__mehdi_probe__';
      ls.setItem(k, '1'); ls.removeItem(k);
      return ls;
    } catch (e) { return null; }
  }

  function defaultNamespace() {
    var meta = global.MEHDI_APP || {};
    return 'mehdi-app:' + (meta.slug || meta.appId || 'default');
  }

  // ------------------------------------------------------------------------
  // بک‌اند ۱: IndexedDB (اصلی)
  // ------------------------------------------------------------------------
  function createIdbBackend(options) {
    var idb = Object.prototype.hasOwnProperty.call(options, 'indexedDB') ? options.indexedDB : global.indexedDB;
    if (!idb) return Promise.reject(new Error('IndexedDB در دسترس نیست.'));
    var dbName = options.dbName;
    var timeoutMs = options.openTimeoutMs || 2500;
    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) { settled = true; reject(new Error('باز شدن IndexedDB بیش از حد طول کشید.')); }
      }, timeoutMs);
      var req;
      try { req = idb.open(dbName, 1); } catch (e) { clearTimeout(timer); return reject(e); }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains('store')) db.createObjectStore('store');
      };
      req.onerror = function () { if (!settled) { settled = true; clearTimeout(timer); reject(req.error || new Error('خطای IndexedDB')); } };
      req.onblocked = function () { if (!settled) { settled = true; clearTimeout(timer); reject(new Error('IndexedDB مسدود است.')); } };
      req.onsuccess = function () {
        if (settled) { try { req.result.close(); } catch (e) {} return; }
        settled = true; clearTimeout(timer);
        var db = req.result;
        function tx(mode, fn) {
          return new Promise(function (res, rej) {
            var t;
            try { t = db.transaction('store', mode); } catch (e) { return rej(e); }
            var store = t.objectStore('store');
            var out;
            try { out = fn(store); } catch (e) { return rej(e); }
            t.oncomplete = function () { res(out && typeof out === 'object' && 'result' in out ? out.result : out); };
            t.onerror = function () { rej(t.error || new Error('خطای تراکنش IndexedDB')); };
            t.onabort = function () { rej(t.error || new Error('تراکنش IndexedDB لغو شد.')); };
          });
        }
        resolve({
          name: 'indexeddb',
          getRaw: function (key) {
            return tx('readonly', function (s) { return s.get(key); });
          },
          setRaw: function (key, value) {
            return tx('readwrite', function (s) { var r = s.put(value, key); return r; }).then(function () {});
          },
          deleteRaw: function (key) {
            return tx('readwrite', function (s) { s.delete(key); }).then(function () {});
          },
          rawKeys: function (prefix) {
            return tx('readonly', function (s) { return s.getAllKeys(); }).then(function (keys) {
              keys = Array.prototype.slice.call(keys || []);
              if (!prefix) return keys;
              return keys.filter(function (k) { return typeof k === 'string' && k.indexOf(prefix) === 0; });
            });
          },
          close: function () { try { db.close(); } catch (e) {} }
        });
      };
    });
  }

  // ------------------------------------------------------------------------
  // بک‌اند ۲: localStorage (fallback)
  // ------------------------------------------------------------------------
  function createLocalStorageBackend(options) {
    var ls = options.localStorage || safeGetStorage();
    if (!ls) return null;
    var ns = options.namespace + '|';
    return {
      name: 'localstorage',
      getRaw: function (key) {
        var raw = ls.getItem(ns + key);
        if (raw === null) return Promise.resolve(undefined);
        try { return Promise.resolve(JSON.parse(raw)); } catch (e) { return Promise.resolve(raw); }
      },
      setRaw: function (key, value) {
        ls.setItem(ns + key, JSON.stringify(value === undefined ? null : value));
        return Promise.resolve();
      },
      deleteRaw: function (key) { ls.removeItem(ns + key); return Promise.resolve(); },
      rawKeys: function (prefix) {
        var out = [];
        for (var i = 0; i < ls.length; i++) {
          var k = ls.key(i);
          if (k && k.indexOf(ns) === 0) {
            var short = k.slice(ns.length);
            if (!prefix || short.indexOf(prefix) === 0) out.push(short);
          }
        }
        return Promise.resolve(out);
      },
      close: function () {}
    };
  }

  // ------------------------------------------------------------------------
  // بک‌اند ۳: حافظهٔ موقت (آخرین سنگر)
  // ------------------------------------------------------------------------
  function createMemoryBackend() {
    var map = new Map();
    return {
      name: 'memory',
      getRaw: function (key) { return Promise.resolve(map.has(key) ? map.get(key) : undefined); },
      setRaw: function (key, value) { map.set(key, value); return Promise.resolve(); },
      deleteRaw: function (key) { map.delete(key); return Promise.resolve(); },
      rawKeys: function (prefix) {
        var out = [];
        map.forEach(function (_v, k) { if (!prefix || k.indexOf(prefix) === 0) out.push(k); });
        return Promise.resolve(out);
      },
      close: function () {}
    };
  }

  // ------------------------------------------------------------------------
  // آداپتور اختیاری SQLite (stub) — برای دیتاست‌های سنگین مثل دخل‌وخرج
  // ------------------------------------------------------------------------
  function createSqliteAdapter(options) {
    options = options || {};
    var plugin = null;
    try {
      plugin = (global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.CapacitorSQLite) || null;
    } catch (e) { plugin = null; }
    var dbName = options.dbName || 'mehdi_store';
    var notImplemented = function (method) {
      return Promise.reject(new Error(
        'SQLite adapter (stub): متد ' + method + ' پیاده‌سازی نشده است. ' +
        'راهنمای فعال‌سازی @capacitor-community/sqlite در template/storage/README.md آمده است.'
      ));
    };
    return {
      name: 'sqlite',
      stub: true,
      available: !!plugin,
      dbName: dbName,
      getRaw: function () { return notImplemented('getRaw'); },
      setRaw: function () { return notImplemented('setRaw'); },
      deleteRaw: function () { return notImplemented('deleteRaw'); },
      rawKeys: function () { return notImplemented('rawKeys'); },
      close: function () { return Promise.resolve(); },
      // نمونهٔ امضای موردنیاز برای تکمیل واقعی (فقط مستندسازی):
      installNotes: [
        'npm install @capacitor-community/sqlite@latest-8 && npx cap sync android',
        'در android/app/build.gradle و MainActivity طبق مستندات پلاگین تنظیم شود',
        'در createStore({ driver: "sqlite", adapter: MehdiStore.sqlite.createAdapter({ dbName }) }) استفاده شود'
      ]
    };
  }

  // ------------------------------------------------------------------------
  // کارخانهٔ اصلی
  // ------------------------------------------------------------------------
  function createStore(userOptions) {
    var meta = global.MEHDI_APP || {};
    var options = Object.assign({
      namespace: defaultNamespace(),
      dbName: 'mehdi-store:' + (meta.slug || meta.appId || 'default'),
      driver: 'indexeddb', // 'indexeddb' | 'localstorage' | 'memory' | 'sqlite'
      autoMigrateFromLocalStorage: true,
      migratePrefixes: null,       // null یعنی همهٔ کلیدها؛ یا آرایهٔ پیشوند مثل ['ui:', 'panel_']
      migrateExcludePrefixes: ['mehdi:', 'mehdi-store:', 'mehdi-app:'],
      fallbackToLocalStorage: true,
      openTimeoutMs: 2500,
      adapter: null,
      logger: (typeof console !== 'undefined' ? console : null)
    }, userOptions || {});
    if (userOptions && userOptions.namespace && !userOptions.dbName) {
      options.dbName = 'mehdi-store:' + String(userOptions.namespace).replace(/[^a-zA-Z0-9:_-]/g, '_');
    }

    var backend = null;
    var initPromise = null;
    var migrationInfo = null;
    var driverFallbackReason = null;

    function warn() {
      if (options.logger && options.logger.warn) {
        try { options.logger.warn.apply(options.logger, ['[MehdiStore]'].concat(Array.prototype.slice.call(arguments))); } catch (e) {}
      }
    }

    function openBackend() {
      var want = String(options.driver || 'indexeddb').toLowerCase();
      if (want === 'sqlite') {
        return Promise.resolve()
          .then(function () {
            var adapter = options.adapter || createSqliteAdapter({ dbName: options.dbName });
            if (adapter.stub || !adapter.available) throw new Error('SQLite stub/plugin در دسترس نیست.');
            return adapter;
          })
          .catch(function (err) {
            driverFallbackReason = 'sqlite: ' + (err && err.message || err);
            warn('SQLite در دسترس نیست؛ fallback به IndexedDB.', driverFallbackReason);
            return openIdb();
          });
      }
      if (want === 'localstorage') {
        var lsb = createLocalStorageBackend({ namespace: options.namespace });
        if (lsb) return Promise.resolve(lsb);
        return Promise.resolve(createMemoryBackend());
      }
      if (want === 'memory') return Promise.resolve(createMemoryBackend());
      return openIdb();
    }

    function openIdb() {
      var idbOpts = { dbName: options.dbName, openTimeoutMs: options.openTimeoutMs };
      if (Object.prototype.hasOwnProperty.call(options, 'indexedDB')) idbOpts.indexedDB = options.indexedDB;
      return createIdbBackend(idbOpts).catch(function (err) {
        driverFallbackReason = 'indexeddb: ' + (err && err.message || err);
        if (options.fallbackToLocalStorage) {
          var lsb = createLocalStorageBackend({ namespace: options.namespace });
          if (lsb) { warn('IndexedDB در دسترس نیست؛ fallback به localStorage.', driverFallbackReason); return lsb; }
        }
        warn('IndexedDB و localStorage در دسترس نیستند؛ ذخیره‌سازی موقت در حافظه.', driverFallbackReason);
        return createMemoryBackend();
      });
    }

    function ensure() {
      if (!initPromise) {
        initPromise = openBackend().then(function (b) {
          backend = b;
          if (options.autoMigrateFromLocalStorage && b.name !== 'localstorage' && b.name !== 'memory') {
            return runMigration({ silent: true }).then(function () { return api; });
          }
          return api;
        });
      }
      return initPromise;
    }

    function migrationDoneKeyExists() {
      return backend.getRaw(MIGRATION_META_KEY).then(function (v) { return v !== undefined && v !== null; });
    }

    /**
     * مهاجرت یک‌باره از localStorage به انبار اصلی.
     * مقادیر به همان شکل رشته‌ای که در localStorage بودند منتقل می‌شوند (بدون parse)
     * تا وفاداری داده‌های قبلی اپ حفظ شود. کلیدهای موجود در انبار بازنویسی نمی‌شوند.
     */
    function runMigration(migrateOptions) {
      migrateOptions = migrateOptions || {};
      if (!backend) return Promise.resolve({ done: false, migrated: 0, skipped: 0, reason: 'not-initialized' });
      if (backend.name === 'localstorage' || backend.name === 'memory') {
        return Promise.resolve({ done: false, migrated: 0, skipped: 0, reason: 'backend=' + backend.name });
      }
      return migrationDoneKeyExists().then(function (done) {
          if (done && !migrateOptions.force) {
            migrationInfo = Object.assign({}, (done && typeof done === 'object') ? done : {}, { done: true, alreadyDone: true, migrated: 0, skipped: 0 });
            return migrationInfo;
          }
          var ls = safeGetStorage();
          if (!ls) return { done: false, migrated: 0, skipped: 0, reason: 'localStorage unavailable' };
          var keys = [];
          try {
            for (var i = 0; i < ls.length; i++) {
              var k = ls.key(i);
              if (k) keys.push(k);
            }
          } catch (e) { return { done: false, migrated: 0, skipped: 0, reason: 'localStorage read error' }; }

          var prefixes = migrateOptions.prefixes || options.migratePrefixes;
          var excludes = options.migrateExcludePrefixes || [];
          var eligible = keys.filter(function (k) {
            if (excludes.some(function (p) { return k.indexOf(p) === 0; })) return false;
            if (prefixes && prefixes.length) return prefixes.some(function (p) { return k.indexOf(p) === 0; });
            return true;
          });

          var migrated = 0, skipped = 0;
          var chain = Promise.resolve();
          eligible.forEach(function (k) {
            chain = chain.then(function () {
              return backend.getRaw(PREFIX_KV + k).then(function (existing) {
                if (existing !== undefined && !migrateOptions.overwrite) { skipped++; return; }
                var raw = null;
                try { raw = ls.getItem(k); } catch (e) { raw = null; }
                if (raw === null) { skipped++; return; }
                return backend.setRaw(PREFIX_KV + k, raw).then(function () { migrated++; });
              });
            });
          });
          return chain.then(function () {
            migrationInfo = { done: true, at: new Date().toISOString(), migrated: migrated, skipped: skipped, totalLocalKeys: eligible.length };
            return backend.setRaw(MIGRATION_META_KEY, migrationInfo).then(function () {
              return Object.assign({}, migrationInfo, { alreadyDone: false });
            });
          });
      });
    }

    function migrateFromLocalStorage(migrateOptions) {
      return ensure().then(function () { return runMigration(migrateOptions); });
    }

    function kvKeys() { return backend.rawKeys(PREFIX_KV); }
    function colPrefix(name) { return PREFIX_COL + String(name) + '\u0000'; }
    function allColNames() {
      return backend.rawKeys(PREFIX_COL).then(function (keys) {
        var set = {};
        keys.forEach(function (k) {
          var rest = k.slice(PREFIX_COL.length);
          var idx = rest.indexOf('\u0000');
          if (idx > 0) set[rest.slice(0, idx)] = true;
        });
        return Object.keys(set);
      });
    }

    var api = {
      version: VERSION,
      options: options,
      init: ensure,
      get driver() { return backend ? backend.name : null; },
      get fallbackReason() { return driverFallbackReason; },
      get migration() { return migrationInfo; },

      get: function (key, fallback) {
        return ensure().then(function () {
          return backend.getRaw(PREFIX_KV + String(key)).then(function (v) {
            return v === undefined ? fallback : v;
          });
        });
      },
      set: function (key, value) {
        return ensure().then(function () {
          return backend.setRaw(PREFIX_KV + String(key), value).then(function () { return value; });
        });
      },
      remove: function (key) {
        return ensure().then(function () { return backend.deleteRaw(PREFIX_KV + String(key)); });
      },
      has: function (key) {
        return ensure().then(function () { return backend.getRaw(PREFIX_KV + String(key)).then(function (v) { return v !== undefined; }); });
      },
      keys: function (prefix) {
        return ensure().then(function () {
          return kvKeys().then(function (keys) {
            var out = keys.map(function (k) { return k.slice(PREFIX_KV.length); });
            if (prefix) out = out.filter(function (k) { return k.indexOf(prefix) === 0; });
            return out;
          });
        });
      },
      clear: function (clearOptions) {
        clearOptions = clearOptions || {};
        return ensure().then(function () {
          var prefixList = [PREFIX_KV];
          if (clearOptions.includeCollections !== false) prefixList.push(PREFIX_COL);
          var chain = Promise.resolve();
          prefixList.forEach(function (prefix) {
            chain = chain.then(function () {
              return backend.rawKeys(prefix).then(function (keys) {
                var c = Promise.resolve();
                keys.forEach(function (k) { c = c.then(function () { return backend.deleteRaw(k); }); });
                return c;
              });
            });
          });
          return chain;
        });
      },
      migrateFromLocalStorage: migrateFromLocalStorage,

      collection: function (name) {
        name = String(name || 'default');
        return {
          name: name,
          list: function () {
            return ensure().then(function () {
              var prefix = colPrefix(name);
              return backend.rawKeys(prefix).then(function (keys) {
                var items = [];
                var chain = Promise.resolve();
                keys.forEach(function (k) {
                  chain = chain.then(function () {
                    return backend.getRaw(k).then(function (v) { if (v !== undefined) items.push(v); });
                  });
                });
                return chain.then(function () { return items; });
              });
            });
          },
          get: function (id) {
            return ensure().then(function () { return backend.getRaw(colPrefix(name) + String(id)); }).then(function (v) { return v === undefined ? null : v; });
          },
          put: function (idOrItem, maybeItem) {
            var explicitId = maybeItem !== undefined ? idOrItem : undefined;
            var item = maybeItem !== undefined ? maybeItem : idOrItem;
            return ensure().then(function () {
              if (item === undefined || item === null) throw new Error('MehdiStore.collection.put: مقدار نامعتبر.');
              var id = explicitId !== undefined ? explicitId : (item && typeof item === 'object' ? item.id : undefined);
              if (id === undefined || id === null || id === '') throw new Error('MehdiStore.collection.put: شناسه (id) لازم است.');
              if (typeof id === 'number') id = String(id);
              var toStore = item;
              if (item && typeof item === 'object' && !Array.isArray(item) && (item.id === undefined || item.id === null)) {
                toStore = Object.assign({}, item, { id: String(id) });
              }
              return backend.setRaw(colPrefix(name) + String(id), toStore).then(function () { return toStore; });
            });
          },
          remove: function (id) {
            return ensure().then(function () { return backend.deleteRaw(colPrefix(name) + String(id)); });
          },
          clear: function () {
            return ensure().then(function () {
              var prefix = colPrefix(name);
              return backend.rawKeys(prefix).then(function (keys) {
                var c = Promise.resolve();
                keys.forEach(function (k) { c = c.then(function () { return backend.deleteRaw(k); }); });
                return c;
              });
            });
          },
          bulkPut: function (items) {
            items = items || [];
            var self = this;
            var chain = Promise.resolve();
            items.forEach(function (it) { chain = chain.then(function () { return self.put(it); }); });
            return chain.then(function () { return items.length; });
          },
          count: function () {
            return ensure().then(function () { return backend.rawKeys(colPrefix(name)); }).then(function (k) { return k.length; });
          }
        };
      },

      /** خروجی JSON-safe از کل داده‌ها برای پشتیبان‌گیری/همگام‌سازی */
      exportSnapshot: function () {
        return ensure().then(function () {
          var snap = { format: 'mehdi-store/v1', version: VERSION, namespace: options.namespace, exportedAt: new Date().toISOString(), kv: {}, collections: {} };
          return kvKeys().then(function (keys) {
            var c = Promise.resolve();
            keys.forEach(function (k) {
              c = c.then(function () {
                return backend.getRaw(k).then(function (v) { snap.kv[k.slice(PREFIX_KV.length)] = v; });
              });
            });
            return c;
          }).then(function () {
            return allColNames();
          }).then(function (names) {
            var c = Promise.resolve();
            names.forEach(function (n) {
              c = c.then(function () { return api.collection(n).list().then(function (items) { snap.collections[n] = items; }); });
            });
            return c;
          }).then(function () { return snap; });
        });
      },

      /** بازگردانی snapshot؛ mode='merge' (پیش‌فرض) یا 'replace' */
      importSnapshot: function (snapshot, importOptions) {
        importOptions = importOptions || {};
        var mode = importOptions.mode === 'replace' ? 'replace' : 'merge';
        return ensure().then(function () {
          if (!snapshot || typeof snapshot !== 'object' || snapshot.format !== 'mehdi-store/v1') {
            throw new Error('MehdiStore.importSnapshot: قالب snapshot معتبر نیست.');
          }
          var stats = { kv: 0, collectionItems: 0 };
          return (mode === 'replace' ? api.clear({ includeCollections: true }) : Promise.resolve()).then(function () {
            var chain = Promise.resolve();
            Object.keys(snapshot.kv || {}).forEach(function (k) {
              chain = chain.then(function () { return backend.setRaw(PREFIX_KV + k, snapshot.kv[k]).then(function () { stats.kv++; }); });
            });
            Object.keys(snapshot.collections || {}).forEach(function (n) {
              (snapshot.collections[n] || []).forEach(function (item) {
                chain = chain.then(function () {
                  return api.collection(n).put(item).then(function () { stats.collectionItems++; });
                });
              });
            });
            return chain.then(function () { return stats; });
          });
        });
      },

      /** تخمین حجم داده‌ها (برای انتخاب SQLite در دیتاست‌های سنگین) */
      stats: function () {
        return ensure().then(function () {
          return Promise.all([backend.rawKeys(PREFIX_KV), backend.rawKeys(PREFIX_COL), allColNames()]).then(function (r) {
            return { driver: backend.name, kvKeys: r[0].length, collectionItems: r[1].length, collections: r[2].length };
          });
        });
      },

      close: function () {
        if (backend && typeof backend.close === 'function') backend.close();
        backend = null; initPromise = null;
      },

      _debug: function () { return { backend: backend, options: options, migrationInfo: migrationInfo }; }
    };

    return api;
  }

  var defaultStore = null;
  function instance() {
    if (!defaultStore) defaultStore = createStore();
    return defaultStore;
  }

  var MehdiStore = {
    version: VERSION,
    createStore: createStore,
    sqlite: { createAdapter: createSqliteAdapter,
      isAvailable: function () { try { return !!(global.Capacitor && global.Capacitor.Plugins && global.Capacitor.Plugins.CapacitorSQLite); } catch (e) { return false; } } },
    configure: function (opts) {
      if (defaultStore) defaultStore.close();
      defaultStore = createStore(opts);
      return defaultStore;
    },
    init: function () { return instance().init(); },
    get driver() { return defaultStore ? defaultStore.driver : null; },
    get migration() { return defaultStore ? defaultStore.migration : null; },
    get fallbackReason() { return defaultStore ? defaultStore.fallbackReason : null; },
    get: function () { return instance().get.apply(instance(), arguments); },
    set: function () { return instance().set.apply(instance(), arguments); },
    remove: function () { return instance().remove.apply(instance(), arguments); },
    has: function () { return instance().has.apply(instance(), arguments); },
    keys: function () { return instance().keys.apply(instance(), arguments); },
    clear: function () { return instance().clear.apply(instance(), arguments); },
    collection: function () { return instance().collection.apply(instance(), arguments); },
    migrateFromLocalStorage: function () { return instance().migrateFromLocalStorage.apply(instance(), arguments); },
    exportSnapshot: function () { return instance().exportSnapshot.apply(instance(), arguments); },
    importSnapshot: function () { return instance().importSnapshot.apply(instance(), arguments); },
    stats: function () { return instance().stats.apply(instance(), arguments); },
    close: function () { if (defaultStore) defaultStore.close(); defaultStore = null; }
  };

  global.MehdiStore = MehdiStore;
  if (typeof module !== 'undefined' && module.exports) module.exports = MehdiStore;
})(typeof window !== 'undefined' ? window : globalThis);
