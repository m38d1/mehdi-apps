# Offline PDF Toolkit (جعبه‌ابزار PDF)

A 100% offline, installable PWA that turns images into PDF, merges PDF files and extracts
pages from a PDF — all inside your browser. No file ever leaves the device, no CDN, no server.

## Features

- **Images → PDF** — pick or drop JPG / PNG / WebP images, reorder them, choose A4 / Letter /
  fit-to-image, orientation and margins; images are converted to JPEG on a canvas and written
  into a valid multi-page PDF (DCTDecode) in pure JavaScript.
- **Merge PDFs** — add up to 30 PDFs, reorder, merge and download a single PDF.
- **Extract / split pages** — load a PDF, type ranges like `1-3, 5, 7-9` (or use quick picks)
  and download a new PDF with just those pages.
- Four languages (FA / EN / AR / ZH, automatic RTL/LTR), light/dark theme, offline Vazirmatn
  fonts, PWA manifest + service worker. Works under `mehdi-apps/apps/pdf-toolkit/` and as a
  standalone GitHub Pages site (all paths are relative `./`).

## How it works (pure-JS engine, `pdf.js`)

- **Writer**: builds PDF 1.4 files with a classic cross-reference table from scratch.
- **Reader**: parses classic xref tables and tables with `/Prev` chains, PDF 1.5+ xref streams
  (FlateDecode, with PNG/TIFF-free predictors 10–15 supported), object streams (`/ObjStm`),
  indirect `/Length` values and broken files via an object-scan fallback.
- **Merge/extract**: walks the page tree (including inherited `Resources` / `MediaBox` /
  `CropBox` / `Rotate`), then copies each page with all transitively referenced objects
  (content streams, fonts, images, XObjects, annotations) into a fresh PDF with renumbered
  objects. Streams are copied byte-for-byte, so compressed content stays compressed.

## Honest limitations

- **Encrypted PDFs are not supported.** A password-protected PDF is rejected with a clear
  localized error message (`ENCRYPTED`). Remove the password in another app first.
- **Some exotic PDFs are rejected** with a clear localized message (`UNSUPPORTED`):
  - object streams / xref streams that use filters other than FlateDecode (e.g. LZW,
    ASCII85) or TIFF predictor 2;
  - damaged files that have neither a readable xref nor recoverable plain objects.
- **Browsers without `DecompressionStream`** (very old browsers) cannot open compressed
  PDFs (PDF 1.5+ with xref/object streams) and show a localized `NEEDS_DECOMPRESS` message.
  Classic PDF 1.4 files and unencrypted PDFs whose pages are plain objects still work.
- Digital signatures, forms/JavaScript, outlines/bookmarks and document metadata are not
  preserved (pages, page content, resources, images, fonts and link annotations are).
- No PDF preview/rendering — pages are listed by count only.
- Very large files are capped at 100 MB per PDF / 40 images per document.

## Tested

Engine unit tests (in Node) cover: classic xref PDFs, xref-stream + object-stream PDFs,
predictor-12 xref streams, encrypted rejection, merge/extract page order, annotation
preservation, images→PDF, invalid input. Generated PDFs were validated with PyMuPDF and
pypdf (strict mode): page count, text order, images and annotations.
