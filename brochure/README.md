# Maple Creek Advisors 2027 trifold

US Letter landscape (11 x 8.5 in), printed on both sides and letter-folded into thirds. Not part of the website: nothing here is built or deployed with the site.

## Panels

| Side | Left | Middle | Right |
| --- | --- | --- | --- |
| Outside | Fold-in flap: who we are (3.625 in) | Back: contact, QR and BUILD (3.6875 in) | Front cover (3.6875 in) |
| Inside | Your advisors (3.6875 in) | Ongoing advisory membership (3.6875 in) | Fold-in: add-ons and resources (3.625 in) |

## Files

| File | What it is |
| --- | --- |
| `content.mjs` | Every word and contact detail. Edit copy here. |
| `styles.css` | Panel layout and brand styles. |
| `build.mjs` | Renders the HTML with Playwright and writes the PDFs, contact sheet and layout report. |
| `check.mjs` | QA: size, page count, metadata, fonts, links, QR decode, wording rules, panel layout. |
| `out/maple-creek-advisors-2027-trifold.pdf` | Digital edition: compressed images, selectable text, working links. |
| `out/maple-creek-advisors-2027-trifold-print.pdf` | Office-print edition: full-resolution images. Not prepared for commercial press (no bleed, RGB). |
| `out/contact-sheet.png` | Both sides with fold lines marked (fold lines are not in the PDFs). |
| `out/maple-creek-advisors-2027-trifold.html` | Rendered source, for review in a browser. |

## Printing and folding

1. Print the print PDF double-sided, landscape, **flip on short edge**, at 100% (not "fit to page").
2. Lay it inside-up. Fold the right panel (add-ons) in first, then fold the left panel over it so the cover faces out.
3. Office printers can't print to the edge, so the dark cover and stripe get a thin white border. That's normal.

## Rebuild

```
cd brochure
npm install
npm run all      # build, then check; exits non-zero if any check fails
```

Needs Node 20+, Playwright with Chromium, Python 3 with Pillow and pypdf, and poppler-utils (`pdfinfo`, `pdffonts`, `pdftotext`, `pdftoppm`).
