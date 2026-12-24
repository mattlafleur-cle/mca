# Maple Creek Advisors 2027 brochure

Eight-page US Letter services brochure. Not part of the website: nothing here is built or deployed with the site.

## Files

| File | What it is |
| --- | --- |
| `content.mjs` | Every word, contact detail and illustrative number. Edit copy here. |
| `styles.css` | Print layout and brand styles. |
| `build.mjs` | Renders the HTML with Playwright and writes the PDFs, contact sheet and layout report. |
| `check.mjs` | QA: page count, size, metadata, fonts, links, QR decode, hiring math, wording rules, layout. |
| `out/maple-creek-advisors-2027-brochure.pdf` | Digital edition: compressed images, selectable text, working links. |
| `out/maple-creek-advisors-2027-brochure-print.pdf` | Office-print edition: full-resolution images. Not prepared for commercial press (no bleed, RGB). |
| `out/contact-sheet.png` | All eight pages at a glance. |
| `out/maple-creek-advisors-2027-brochure.html` | Rendered source, for review in a browser. |

## Rebuild

```
cd brochure
npm install
npm run all      # build, then check; exits non-zero if any check fails
```

Needs Node 20+, Playwright with Chromium, Python 3 with Pillow and pypdf, and poppler-utils (`pdfinfo`, `pdffonts`, `pdftotext`, `pdftoppm`).

## Editing notes

- The hiring math (`hire` in `content.mjs`) recomputes the chart, table and formula. `check.mjs` confirms cost / margin = sales needed.
- The QR code is generated from `contact.bookingUrl` on every build and decoded by `check.mjs`.
- Fonts come from the site (`src/assets/fonts`), photos from `src/assets/photos`. Use only approved public photos.
- All examples, names and figures are fictional and labeled illustrative. Keep it that way.
