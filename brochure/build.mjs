// Builds the Maple Creek Advisors 2027 trifold from content.mjs and styles.css.
//   cd brochure && npm install && npm run all
// Output (brochure/out/):
//   maple-creek-advisors-2027-trifold.pdf        digital: compressed images, selectable text, working links
//   maple-creek-advisors-2027-trifold-print.pdf  office print: full-resolution images, print duplex, flip on short edge
//   maple-creek-advisors-2027-trifold.html       the rendered source, for review in a browser
//   contact-sheet.png                             both sides, with fold lines marked
//   layout-report.json                            overflow and margin results, read by check.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import QRCode from 'qrcode';
import { contact, meta, outside, inside } from './content.mjs';

// Playwright is preinstalled in this environment; elsewhere, run `npm install playwright` in brochure/.
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
const out = join(here, 'out');
const work = join(here, '.build');
const name = 'maple-creek-advisors-2027-trifold';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Approved public photos from the website. Digital copies are resized and recompressed; print uses originals.
const photos = {
  river: 'src/assets/photos/cuyahoga-river.jpg',
  josh: 'src/assets/photos/josh-muller.jpg',
  greg: 'src/assets/photos/greg-snyder.jpg',
  matt: 'src/assets/photos/matt-lafleur.jpg',
  workshop: 'src/assets/photos/events/commons-session.jpg',
};
const digitalSize = { river: 1100, josh: 240, greg: 240, matt: 240, workshop: 800 };
function prepImages(variant) {
  const dir = join(work, `img-${variant}`);
  mkdirSync(dir, { recursive: true });
  const map = {};
  for (const [k, rel] of Object.entries(photos)) {
    const dest = join(dir, `${k}.jpg`);
    if (variant === 'print') copyFileSync(join(repo, rel), dest);
    else execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
w = int(sys.argv[3])
if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
im.save(sys.argv[2], 'JPEG', quality=76, optimize=True, progressive=True)
`, join(repo, rel), dest, String(digitalSize[k])]);
    map[k] = `img-${variant}/${k}.jpg`;
  }
  return map;
}

const logo = readFileSync(join(repo, 'src/assets/logo.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace('<svg ', '<svg role="img" aria-label="Maple Creek Advisors logo" ');
const qr = await QRCode.toString(contact.bookingUrl, { type: 'svg', errorCorrectionLevel: 'M', margin: 2, color: { dark: '#231f20', light: '#ffffff' } });
const fontUrl = (f) => `file://${join(repo, 'src/assets/fonts', f)}`;

function html(img) {
  const F = outside.flap, B = outside.back, C = outside.cover, T = inside.team, M = inside.membership, A = inside.addons;
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.subject)}">
<style>
@font-face { font-family: 'Libre Franklin'; font-style: normal; font-weight: 100 900; src: url('${fontUrl('libre-franklin-normal-f2d133.woff2')}') format('woff2'); }
@font-face { font-family: 'Libre Franklin'; font-style: italic; font-weight: 100 900; src: url('${fontUrl('libre-franklin-italic-a9a0f6.woff2')}') format('woff2'); }
${readFileSync(join(here, 'styles.css'), 'utf8')}
</style></head><body>

<section class="sheet outside" aria-label="Outside of the brochure">
  <div class="panel p1 flap" aria-label="Who we are">
    <div class="pin">
      <p class="eyebrow">${esc(F.eyebrow)}</p>
      <h2 class="headline">${esc(F.headline)}</h2>
      <div class="lead">${F.body.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      <div class="principles"><h3>${esc(F.principlesHeading)}</h3><ul>${F.principles.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul></div>
      <figure class="flap-photo"><img src="${img.workshop}" alt="Josh Muller presenting to a room of business owners and leaders at The Business Commons of Cuyahoga Falls"><p class="small">A workshop at The Business Commons of Cuyahoga Falls.</p></figure>
    </div>
  </div>
  <div class="panel p2 back" aria-label="Contact">
    <div class="pin">
      <div>
        <h2>${esc(B.close)}</h2>
        <p class="sub">${esc(B.closeSub)}</p>
        <a class="qr" href="${contact.bookingUrl}">${qr}<p>${esc(contact.bookingLabel).replace(/ (\d+-minute)/, '<br>$1')}</p></a>
        <div class="reach"><p class="site"><a href="${contact.siteUrl}">${contact.site}</a></p><p class="mail"><a href="mailto:${contact.email}">${contact.email}</a></p></div>
        <p class="offices">Offices in ${esc(contact.offices.slice(0, -1).join(', '))} and ${esc(contact.offices.at(-1))}, Ohio</p>
      </div>
      <a class="build" href="${B.build.url}" aria-label="BUILD, Business United In Leadership Development, ${B.build.urlLabel}">
        <div class="build-head"><p class="build-word" aria-hidden="true">${B.build.letters.map(([l]) => `<b>${l}</b>`).join('')}</p><p class="build-full">${B.build.letters.map(([, w]) => esc(w)).join(' ')}</p></div>
        <div class="build-copy"><p class="build-tag">${esc(B.build.tagline)}</p><p>${esc(B.build.body)}</p><p class="build-note">${esc(B.build.note)} <strong>${esc(B.build.urlLabel)}</strong></p></div>
      </a>
      <div>
        <div class="back-brand"><div class="logo">${logo}</div><span>Maple Creek Advisors</span></div>
      </div>
    </div>
  </div>
  <div class="panel p3 cover" aria-label="Cover">
    <div class="cover-photo" style="background-image:url('${img.river}')" role="img" aria-label="The Cuyahoga River and a stone arch bridge in Northeast Ohio"></div>
    <div class="cover-wash"></div>
    <div class="pin">
      <div><div class="badge">${logo}</div><p class="brand-name">Maple Creek Advisors<small>${esc(meta.edition)}</small></p></div>
      <div>
        <h1>${esc(C.headline)}</h1>
        <p class="sub">${esc(C.sub)}</p>
        <ul class="areas">${C.areas.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="stripe"></div>
  </div>
</section>

<section class="sheet inside" aria-label="Inside of the brochure">
  <div class="panel p1 team" aria-label="${esc(T.eyebrow)}">
    <div class="pin">
      <p class="eyebrow">${esc(T.eyebrow)}</p>
      <h2 class="headline">${esc(T.headline)}</h2>
      ${T.people.map((p) => `<div class="person"><img src="${img[p.photo]}" alt="${esc(p.name)}"><div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p><p class="leads">${esc(p.leads)}</p><p class="q">“${esc(p.question)}”</p></div></div>`).join('')}
      <p class="team-foot">${esc(T.foot)}</p>
    </div>
  </div>
  <div class="panel p2 membership" aria-label="${esc(M.eyebrow)}">
    <div class="pin">
      <p class="eyebrow">${esc(M.eyebrow)}</p>
      <h2 class="headline">${esc(M.headline)}</h2>
      <ol class="offers">${M.items.map(([k, v]) => `<li><b>${esc(k)}</b><p>${esc(v)}</p></li>`).join('')}</ol>
      <div class="proposal"><h3>${esc(B.proposalHeading)}</h3><p>${esc(B.proposal)}</p></div>
      <p class="small">${esc(M.trademark)}</p>
    </div>
  </div>
  <div class="panel p3 addons" aria-label="${esc(A.eyebrow)}">
    <div class="pin">
      <p class="eyebrow">${esc(A.eyebrow)}</p>
      <h2 class="headline">${esc(A.headline)}</h2>
      ${A.items.map(([k, v]) => `<div class="addon"><b>${esc(k)}</b><p>${esc(v)}</p></div>`).join('')}
      <div class="beyond"><h3>${esc(A.beyondHeading)}</h3><ul>${A.beyond.map(([k, v]) => `<li><b>${esc(k)}.</b> ${esc(v)}</li>`).join('')}</ul></div>
    </div>
  </div>
</section>
</body></html>`;
}

const browser = await chromium.launch();
const report = {};
for (const variant of ['digital', 'print']) {
  const img = prepImages(variant);
  const file = join(work, `${variant}.html`);
  writeFileSync(file, html(img));
  const page = await browser.newPage({ viewport: { width: 1056, height: 816 } });
  await page.goto(`file://${file}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (variant === 'digital') {
    // Each panel holds its content; text keeps 0.5 in from the sheet edges and 0.3 in from each fold.
    report.layout = await page.evaluate(() => {
      const IN = 96;
      return [...document.querySelectorAll('.sheet')].flatMap((sheet, s) => {
        const sb = sheet.getBoundingClientRect();
        const panels = [...sheet.querySelectorAll('.panel')];
        const folds = panels.slice(1).map((p) => p.getBoundingClientRect().left);
        return panels.map((pg, i) => {
          const pin = pg.querySelector('.pin');
          const overflow = pin.scrollHeight > pin.clientHeight + 1;
          const kids = [...pin.children].map((k) => k.getBoundingClientRect());
          let overlap = false;
          for (let k = 1; k < kids.length; k++) if (kids[k].top < kids[k - 1].bottom - 1) overlap = true;
          const outside = [];
          const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const t = walker.currentNode;
            if (!t.textContent.trim()) continue;
            const r = document.createRange(); r.selectNodeContents(t);
            for (const rc of r.getClientRects()) {
              const nearFold = folds.some((f) => rc.right > f - 0.3 * IN && rc.left < f + 0.3 * IN);
              // Vertical tolerance of 2 px: glyph ascenders can rise slightly above a tight line box.
              const nearEdge = rc.left < sb.left + 0.5 * IN - 0.5 || rc.right > sb.right - 0.5 * IN + 0.5 || rc.top < sb.top + 0.5 * IN - 2 || rc.bottom > sb.bottom - 0.5 * IN + 2;
              if (nearFold || nearEdge) outside.push(t.textContent.trim().slice(0, 40));
            }
          }
          const sizes = [...pg.querySelectorAll('p, li, b, h3')].map((e) => parseFloat(getComputedStyle(e).fontSize) * 0.75);
          const body = [...pg.querySelectorAll('.lead p, .leads, .offers p, .addon p, .principles li')].map((e) => parseFloat(getComputedStyle(e).fontSize) * 0.75);
          return { side: s ? 'inside' : 'outside', panel: i + 1, widthIn: +(pg.getBoundingClientRect().width / IN).toFixed(4), overflow, overlap, outside, minPt: Math.min(...sizes), minBodyPt: body.length ? Math.min(...body) : null, slackIn: +((pin.clientHeight - pin.scrollHeight) / IN).toFixed(2) };
        });
      });
    });
    copyFileSync(file, join(out, `${name}.html`));
  }
  await page.pdf({ path: join(out, variant === 'digital' ? `${name}.pdf` : `${name}-print.pdf`), width: '11in', height: '8.5in', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  await page.close();
}
await browser.close();
mkdirSync(join(out, 'img-digital'), { recursive: true });
for (const f of readdirSync(join(work, 'img-digital'))) copyFileSync(join(work, 'img-digital', f), join(out, 'img-digital', f));
writeFileSync(join(out, 'layout-report.json'), JSON.stringify(report, null, 2));

// Contact sheet: both sides stacked, fold lines drawn in for review only (not in the PDFs).
execFileSync('pdftoppm', ['-r', '60', '-png', join(out, `${name}.pdf`), join(work, 'sheet')]);
execFileSync('python3', ['-I', '-c', `
import sys, glob
from PIL import Image, ImageDraw
files = sorted(glob.glob(sys.argv[1] + '/sheet-*.png'))
ims = [Image.open(f).convert('RGB') for f in files]
w, h = ims[0].size
pad = 30
sheet = Image.new('RGB', (w + 2 * pad, 2 * h + 3 * pad + 40), '#e9e6e2')
d = ImageDraw.Draw(sheet)
folds = {0: [3.625, 3.625 + 3.6875], 1: [3.6875, 3.6875 * 2]}
labels = ['Outside: fold-in flap | back | front cover', 'Inside: left | middle | fold-in panel']
for i, im in enumerate(ims):
    x, y = pad, pad + i * (h + pad + 20)
    sheet.paste(im, (x, y))
    for f in folds[i]:
        fx = x + round(f / 11 * w)
        for yy in range(y, y + h, 8): d.line([(fx, yy), (fx, yy + 4)], fill='#9d2235', width=1)
    d.text((x, y + h + 4), labels[i], fill='#231f20')
sheet.save(sys.argv[2])
`, work, join(out, 'contact-sheet.png')]);
console.log(`Built ${name}.pdf, ${name}-print.pdf, contact-sheet.png in brochure/out/`);
