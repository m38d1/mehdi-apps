/*!
 * persian-number-words.js — Persian number-to-words converter
 * Persian/RTL offline invoice generator · zero dependencies · ES2017 · file:// safe
 *
 * API:
 *   PersianNumberWords.toWords(1250000)
 *     -> "یک میلیون و دویست و پنجاه هزار"
 *   PersianNumberWords.toCurrencyWords(1250000, "تومان")
 *     -> "یک میلیون و دویست و پنجاه هزار تومان"
 *
 * Accepts Latin, Persian (۰-۹) and Arabic-Indic (٠-٩) digits, plus group
 * separators (٬ , ، space). Integers are supported up to 18 digits
 * (999,999,999,999,999,999). Up to three decimal places are expressed with
 * دهم / صدم / هزارم. Non-numeric input returns "".
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PersianNumberWords = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

  var ONES = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];
  var TEENS = ['ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
  var TENS = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
  var HUNDREDS = ['', 'صد', 'دویست', 'سیصد', 'چهارصد', 'پانصد', 'ششصد', 'هفتصد', 'هشتصد', 'نهصد'];
  var SCALES = ['', 'هزار', 'میلیون', 'میلیارد', 'تریلیون', 'کوآدریلیون'];
  var FRACTION_SCALES = ['', 'دهم', 'صدم', 'هزارم'];

  function toLatinDigits(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[۰-۹٠-٩]/g, function (ch) {
      var i = FA_DIGITS.indexOf(ch);
      return i !== -1 ? String(i) : String(AR_DIGITS.indexOf(ch));
    });
  }

  /** 0..999 -> Persian words ("" for 0) */
  function threeDigitToWords(n) {
    if (!n) return '';
    var parts = [];
    var hundreds = Math.floor(n / 100);
    var rest = n % 100;

    if (hundreds > 0) parts.push(HUNDREDS[hundreds]);

    if (rest > 0) {
      if (rest < 10) {
        parts.push(ONES[rest]);
      } else if (rest < 20) {
        parts.push(TEENS[rest - 10]);
      } else {
        var tens = Math.floor(rest / 10);
        var ones = rest % 10;
        parts.push(TENS[tens] + (ones ? ' و ' + ONES[ones] : ''));
      }
    }

    return parts.join(' و ');
  }

  function integerToWords(digits) {
    // digits: canonical Latin string, no leading zeros (except "0"), length <= 18
    if (digits === '0') return 'صفر';

    var groups = [];
    for (var end = digits.length; end > 0; end -= 3) {
      groups.push(digits.slice(Math.max(0, end - 3), end));
    }

    var pieces = [];
    for (var i = groups.length - 1; i >= 0; i -= 1) {
      var group = parseInt(groups[i], 10);
      if (!group) continue;
      var words = threeDigitToWords(group);
      if (i > 0) words += ' ' + SCALES[i];
      pieces.push(words);
    }

    return pieces.length ? pieces.join(' و ') : 'صفر';
  }

  /**
   * Convert a number (or numeric string using Persian/Arabic/Latin digits)
   * into Persian words. Returns "" when the input is not a valid number.
   */
  function toWords(value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'number' && !isFinite(value)) return '';

    var raw = toLatinDigits(value).trim();
    if (!raw) return '';

    // Normalize separators and signs.
    raw = raw.replace(/[٬,،\s\u00A0]/g, '').replace(/٫/g, '.').replace(/[−–—]/g, '-');

    var negative = false;
    if (raw.charAt(0) === '-') {
      negative = true;
      raw = raw.slice(1);
    } else if (raw.charAt(0) === '+') {
      raw = raw.slice(1);
    }

    if (!/^\d+(\.\d+)?$/.test(raw)) return '';

    var parts = raw.split('.');
    var integerPart = parts[0].replace(/^0+(?=\d)/, '');
    var fractionPart = parts.length > 1 ? parts[1].replace(/0+$/, '') : '';

    // String-based grouping keeps exact decimal digits; support up to 10^18 - 1.
    if (integerPart.length > 18) return '';
    if (fractionPart.length > 3) return '';

    var result = integerPart === '0' && fractionPart ? '' : integerToWords(integerPart);

    if (fractionPart) {
      var fractionValue = parseInt(fractionPart, 10);
      if (fractionValue > 0) {
        var fractionWords = integerToWords(String(fractionValue)) + ' ' + FRACTION_SCALES[fractionPart.length];
        result = result ? result + ' و ' + fractionWords : fractionWords;
      }
    }

    if (!result) result = 'صفر';

    if (negative && !(integerPart === '0' && !fractionPart)) {
      result = 'منفی ' + result;
    }

    return result;
  }

  function toCurrencyWords(value, currency) {
    var words = toWords(value);
    if (!words) return '';
    var unit = currency === null || currency === undefined ? '' : String(currency).trim();
    return unit ? words + ' ' + unit : words;
  }

  return {
    version: '1.0.0',
    toWords: toWords,
    toCurrencyWords: toCurrencyWords
  };
});
