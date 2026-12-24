// Builds the Maple Creek Advisors 2027 brochure from content.mjs and styles.css.
//   cd brochure && npm install && npm run all
// Output (brochure/out/):
//   maple-creek-advisors-2027-brochure.pdf        digital: compressed images, selectable text, working links
//   maple-creek-advisors-2027-brochure-print.pdf  office print: full-resolution images
//   maple-creek-advisors-2027-brochure.html       the rendered source, for review in a browser
//   contact-sheet.png                              all eight pages at a glance
//   layout-report.json                             overflow and safe-margin results, read by check.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { createRequire } from 'node:module';
import { contact, hire, salesNeeded, meta, people, pages } from './content.mjs';

// Playwright is preinstalled globally in this environment; elsewhere, run `npm install playwright` in brochure/.
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
const out = join(here, 'out');
const work = join(here, '.build');
const name = 'maple-creek-advisors-2027-brochure';
mkdirSync(out, { recursive: true });
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const usd = (n) => `$${Math.round(n).toLocaleString('en-US')}`;

// Images: approved public photos from the website. Digital copies are resized and recompressed; print uses originals.
const photos = {
  river: 'src/assets/photos/cuyahoga-river.jpg',
  josh: 'src/assets/photos/josh-muller.jpg',
  greg: 'src/assets/photos/greg-snyder.jpg',
  matt: 'src/assets/photos/matt-lafleur.jpg',
  workshop: 'src/assets/photos/events/commons-session.jpg',
  retreat: 'src/assets/photos/aruba-retreat-1.jpg',
};
const digitalSize = { river: 1500, josh: 260, greg: 260, matt: 260, workshop: 900, retreat: 640 };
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
im.save(sys.argv[2], 'JPEG', quality=74, optimize=True, progressive=True)
`, join(repo, rel), dest, String(digitalSize[k])]);
    map[k] = `img-${variant}/${k}.jpg`;
  }
  return map;
}

const logo = readFileSync(join(repo, 'src/assets/logo.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace('<svg ', '<svg role="img" aria-label="Maple Creek Advisors logo" ');
const qr = await QRCode.toString(contact.bookingUrl, { type: 'svg', errorCorrectionLevel: 'M', margin: 2, color: { dark: '#231f20', light: '#ffffff' } });
const fontUrl = (f) => `file://${join(repo, 'src/assets/fonts', f)}`;

const footer = (n) => `<footer class="foot"><span><b>Maple Creek Advisors</b> &nbsp;·&nbsp; <a href="${contact.siteUrl}">${contact.site}</a> &nbsp;·&nbsp; <a href="mailto:${contact.email}">${contact.email}</a></span><span class="num">${n}</span></footer>`;
const who = (id, img) => `<div class="who"><img src="${img[id]}" alt="${esc(people[id].name)}"><span>With ${esc(people[id].name)}</span></div>`;

function waterfall() {
  // Illustrative monthly view: new sales, less variable costs, leaves contribution, which covers the role's cost.
  const s = salesNeeded(), variable = s * (1 - hire.margin), contrib = s * hire.margin;
  const W = 330, H = 200, base = 160, top = 22, scale = (base - top) / s;
  const bar = (x, y0, v, cls, label, val) => {
    const h = v * scale, y = y0 - h;
    return `<rect x="${x}" y="${y.toFixed(1)}" width="58" height="${h.toFixed(1)}" rx="3" class="${cls}"/><text x="${x + 29}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#231f20">${val}</text><text x="${x + 29}" y="${base + 16}" text-anchor="middle" font-size="11" fill="#57514f">${label[0]}</text><text x="${x + 29}" y="${base + 30}" text-anchor="middle" font-size="11" fill="#57514f">${label[1]}</text>`;
  };
  return `<svg viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Illustrative monthly view: ${usd(s)} of new sales, less ${usd(variable)} of variable costs, leaves ${usd(contrib)} of contribution, which covers the ${usd(hire.monthlyCost)} monthly cost of the role.">
    <line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#ddd7d1"/>
    <style>.b1{fill:#1f74b3}.b2{fill:#d86018}.b3{fill:#1e6b3f}.b4{fill:#231f20}</style>
    ${bar(10, base, s, 'b1', ['New sales', 'per month'], usd(s))}
    ${bar(90, base - contrib * scale, variable, 'b2', ['Less variable', `costs (${Math.round((1 - hire.margin) * 100)}%)`], `${usd(variable)}`)}
    ${bar(170, base, contrib, 'b3', ['Contribution', `(${Math.round(hire.margin * 100)}%)`], usd(contrib))}
    ${bar(250, base, hire.monthlyCost, 'b4', ['Cost of', 'the role'], usd(hire.monthlyCost))}
    <line x1="68" y1="${base - s * scale}" x2="90" y2="${base - s * scale}" stroke="#57514f" stroke-dasharray="3 3"/>
    <line x1="228" y1="${base - contrib * scale}" x2="250" y2="${base - contrib * scale}" stroke="#57514f" stroke-dasharray="3 3"/>
  </svg>`;
}

function html(img) {
  const p = pages;
  const L = p.leadership, P = p.people, O = p.operations, F = p.finance, R = p.retreat, S = p.start;
  const s = salesNeeded();
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.subject)}">
<style>
@font-face { font-family: 'Libre Franklin'; font-style: normal; font-weight: 100 900; src: url('${fontUrl('libre-franklin-normal-f2d133.woff2')}') format('woff2'); }
@font-face { font-family: 'Libre Franklin'; font-style: italic; font-weight: 100 900; src: url('${fontUrl('libre-franklin-italic-a9a0f6.woff2')}') format('woff2'); }
${readFileSync(join(here, 'styles.css'), 'utf8')}
</style></head><body>

<section class="page cover" aria-label="Cover">
  <div class="cover-photo" style="background-image:url('${img.river}')" role="img" aria-label="The Cuyahoga River and a stone arch bridge in Northeast Ohio"></div>
  <div class="cover-wash"></div>
  <div class="inner">
    <div class="brand"><div class="badge">${logo}</div><div class="brand-name">Maple Creek Advisors<small>${esc(meta.edition)}</small></div></div>
    <div>
      <h1>${esc(p.cover.headline)}</h1>
      <p class="sub">${esc(p.cover.sub)}</p>
      <div class="cover-foot"><span>${esc(contact.offices)}</span><span>${contact.site}</span></div>
    </div>
  </div>
  <div class="stripe"></div>
</section>

<section class="page" aria-label="Start with one decision">
  <div class="inner">
    <p class="eyebrow">${esc(p.decision.eyebrow)}</p>
    <div class="bigq"><p class="label">An owner’s question (illustrative)</p><p>“${esc(p.decision.question)}”</p></div>
    <p class="lead">${esc(p.decision.intro)}</p>
    <div class="change"><h2>${esc(p.decision.changeHeading)}</h2><p>${esc(p.decision.change)}</p></div>
    <ul class="trio">${['josh', 'greg', 'matt'].map((id) => `<li><img src="${img[id]}" alt="${esc(people[id].name)}"><h3>${esc(people[id].name)}</h3><p class="leads">${esc(people[id].leads)}</p><p class="q">“${esc(people[id].question)}”</p></li>`).join('')}</ul>
  </div>
  ${footer(2)}
</section>

<section class="page" aria-label="${esc(L.eyebrow)}">
  <div class="inner">
    ${who(L.who, img)}
    <p class="eyebrow">${esc(L.eyebrow)}</p>
    <h2 class="headline">${esc(L.headline)}</h2>
    <p class="lead">${esc(L.lead)}</p>
    <div class="split">
      <div class="box keep"><h3><span class="sw" style="background:var(--chart-a)"></span>${esc(L.keepLabel)}</h3><ul>${L.keep.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div class="box hand"><h3><span class="sw" style="background:var(--orange)"></span>${esc(L.handLabel)}</h3><ul>${L.hand.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    </div>
    <div class="card90"><span class="label">${esc(L.priorityLabel)} (illustrative)</span><dl>${L.priority.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
    <div class="rhythm"><h3>${esc(L.rhythmHeading)}</h3><ol>${L.rhythm.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ol></div>
  </div>
  ${footer(3)}
</section>

<section class="page" aria-label="${esc(P.eyebrow)}">
  <div class="inner">
    ${who(P.who, img)}
    <p class="eyebrow">${esc(P.eyebrow)}</p>
    <h2 class="headline">${esc(P.headline)}</h2>
    <p class="lead">${esc(P.lead)}</p>
    <div class="tests">${P.tests.map(([h, items]) => `<div class="box"><h3>${esc(h)}</h3><ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
    <div class="handoff"><h3>${esc(P.handoffHeading)}</h3>
      <div class="flow"><div class="lane lane-a"><small>From</small>Sales</div><div class="bridge"><dl>${P.handoff.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div><div class="lane lane-b"><small>To</small>Operations</div></div>
    </div>
    <div class="workshop"><img src="${img.workshop}" alt="Josh Muller presenting to a room of business owners and leaders at The Business Commons of Cuyahoga Falls"><div><h3>${esc(P.workshopHeading)}</h3><p>${esc(P.workshop)}</p><p class="note">${esc(P.trademark)}</p></div></div>
  </div>
  ${footer(4)}
</section>

<section class="page" aria-label="${esc(O.eyebrow)}">
  <div class="inner">
    ${who(O.who, img)}
    <p class="eyebrow">${esc(O.eyebrow)}</p>
    <h2 class="headline">${esc(O.headline)}</h2>
    <p class="lead">${esc(O.lead)}</p>
    <div class="dash"><div class="dash-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Sample Company · weekly dashboard</span><span>Illustrative</span></div>
      <table><thead><tr>${O.dashCols.map((c) => `<th>${esc(c)}</th>`).join('')}<th>Status</th></tr></thead>
      <tbody>${O.dashRows.map((r) => `<tr><td>${esc(r[0])}</td><td class="num">${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td><span class="pill pill-${r[5]}">${r[5] === 'on' ? '<i class="tick" aria-hidden="true"></i>' : '!'} ${esc(O.status[r[5]])}</span></td></tr>`).join('')}</tbody></table>
    </div>
    <p class="note dash-cap">${esc(O.dashLabel)}. Every row is fictional.</p>
    <div class="two"><div><h3>${esc(O.updateHeading)}</h3><p>${esc(O.update)}</p></div>
      <div class="ai"><h3>${esc(O.aiHeading)}</h3><ol>${O.ai.map(([k, v], i) => `<li${i === 2 ? ' class="human"' : ''}><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ol><p class="note">${esc(O.aiNote)}</p></div>
    </div>
  </div>
  ${footer(5)}
</section>

<section class="page" aria-label="${esc(F.eyebrow)}">
  <div class="inner">
    ${who(F.who, img)}
    <p class="eyebrow">${esc(F.eyebrow)}</p>
    <h2 class="headline">${esc(F.headline)}</h2>
    <p class="lead">${esc(F.lead)}</p>
    <div class="fin">
      <div class="waterfall"><h3>One month, illustrative</h3>${waterfall()}</div>
      <div><h3>${esc(F.stepsHeading)}</h3>
        <ol class="steps">
          <li><span>Monthly cost of the role, fully loaded</span><b>${usd(hire.monthlyCost)}</b></li>
          <li><span>Contribution margin on new sales</span><b>${Math.round(hire.margin * 100)}%</b></li>
          <li class="total"><span>New monthly sales needed to cover it</span><b>${usd(s)}</b></li>
        </ol>
        <p class="formula">${usd(hire.monthlyCost)} ÷ ${Math.round(hire.margin * 100)}% = <b>${usd(s)}</b> a month, if other fixed costs stay flat.</p>
      </div>
    </div>
    <div class="cashbox"><h3>${esc(F.cashHeading)}</h3><p>${esc(F.cash(hire.collectionDays))}</p></div>
    <div class="bd"><div><h3>${esc(F.bringHeading)}</h3><ul>${F.bring.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div><div class="decide"><h3>${esc(F.decideHeading)}</h3><ul>${F.decide.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div>
    <p class="scope">${esc(F.scope)} All figures on this page are illustrative.</p>
  </div>
  ${footer(6)}
</section>

<section class="page" aria-label="${esc(R.eyebrow)}">
  <div class="inner">
    <p class="eyebrow">${esc(R.eyebrow)}</p>
    <div class="retreat-top"><div><h2 class="headline">${esc(R.headline)}</h2><p class="lead">${esc(R.lead)}</p></div><img src="${img.retreat}" alt="A Maple Creek Advisors facilitator speaks to a leadership team at a private retreat"></div>
    <table class="compare"><thead><tr>${R.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${R.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>
    <p class="note" style="margin-top:0.06in">${esc(R.rowNote)}</p>
    <div class="beyond"><h2>${esc(R.beyondHeading)}</h2><ul>${R.beyond.map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join('')}</ul></div>
  </div>
  ${footer(7)}
</section>

<section class="page" aria-label="${esc(S.eyebrow)}">
  <div class="inner">
    <p class="eyebrow">${esc(S.eyebrow)}</p>
    <h2 class="headline">${esc(S.headline)}</h2>
    <ul class="matches">${S.matches.map(([a, b]) => `<li><span>${esc(a)}</span><span aria-hidden="true"></span><b>${esc(b)}</b></li>`).join('')}</ul>
    <div class="how"><h3>${esc(S.howHeading)}</h3><ul>${S.how.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="closer"><div><h2>${esc(S.close)}</h2><p>${esc(S.closeSub)}</p><p class="site"><a href="${contact.siteUrl}">${contact.site}</a></p><p class="mail"><a href="mailto:${contact.email}">${contact.email}</a></p></div>
      <a class="qr" href="${contact.bookingUrl}">${qr}<p>${esc(contact.bookingLabel)}</p></a></div>
  </div>
  ${footer(8)}
</section>
</body></html>`;
}

const browser = await chromium.launch();
const report = {};
for (const variant of ['digital', 'print']) {
  const img = prepImages(variant);
  const file = join(work, `${variant}.html`);
  writeFileSync(file, html(img));
  const page = await browser.newPage();
  await page.goto(`file://${file}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (variant === 'digital') {
    // Layout check: every page holds its content, and all text sits at least 0.5in inside the trim.
    report.layout = await page.evaluate(() => {
      const IN = 96, safe = 0.5 * IN;
      return [...document.querySelectorAll('.page')].map((pg, i) => {
        const box = pg.getBoundingClientRect();
        const inner = pg.querySelector('.inner');
        const overflow = inner ? inner.scrollHeight > inner.clientHeight + 1 : false;
        const outside = [];
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const t = walker.currentNode;
          if (!t.textContent.trim()) continue;
          const r = document.createRange(); r.selectNodeContents(t);
          for (const rc of r.getClientRects()) {
            if (rc.left < box.left + safe - 0.5 || rc.right > box.right - safe + 0.5 || rc.top < box.top + safe - 0.5 || rc.bottom > box.bottom - safe + 0.5) outside.push(t.textContent.trim().slice(0, 40));
          }
        }
        // Collisions inside .inner: the last block must end above the footer rule.
        const foot = pg.querySelector('.foot');
        const last = inner ? [...inner.children].pop().getBoundingClientRect().bottom : 0;
        const clash = foot ? last > foot.getBoundingClientRect().top - 4 : false;
        const fontSizes = [...pg.querySelectorAll('p, li, td, dd, dt')].map((e) => parseFloat(getComputedStyle(e).fontSize) * 0.75);
        // Sibling overlap: no block inside .inner may start above the previous one's bottom edge.
        let overlap = false;
        if (inner) { const kids = [...inner.children].map((k) => k.getBoundingClientRect()); for (let k = 1; k < kids.length; k++) if (kids[k].top < kids[k - 1].bottom - 1) overlap = true; }
        return { page: i + 1, overflow, overlap, outside, clash, minBodyPt: Math.min(...fontSizes) };
      });
    });
    copyFileSync(file, join(out, `${name}.html`));
  }
  await page.pdf({ path: join(out, variant === 'digital' ? `${name}.pdf` : `${name}-print.pdf`), width: '8.5in', height: '11in', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
  await page.close();
}
await browser.close();
// The review HTML refers to images by relative path; give it the digital copies beside it.
mkdirSync(join(out, 'img-digital'), { recursive: true });
for (const f of readdirSync(join(work, 'img-digital'))) copyFileSync(join(work, 'img-digital', f), join(out, 'img-digital', f));
writeFileSync(join(out, 'layout-report.json'), JSON.stringify(report, null, 2));

// Contact sheet: all pages side by side.
execFileSync('pdftoppm', ['-r', '45', '-png', join(out, `${name}.pdf`), join(work, 'sheet')]);
execFileSync('python3', ['-I', '-c', `
import sys, glob
from PIL import Image, ImageDraw
files = sorted(glob.glob(sys.argv[1] + '/sheet-*.png'))
ims = [Image.open(f).convert('RGB') for f in files]
w, h = ims[0].size
pad = 24
sheet = Image.new('RGB', (4 * w + 5 * pad, 2 * h + 3 * pad + 40), '#e9e6e2')
d = ImageDraw.Draw(sheet)
for i, im in enumerate(ims):
    x = pad + (i % 4) * (w + pad); y = pad + (i // 4) * (h + pad + 20)
    sheet.paste(im, (x, y))
    d.text((x, y + h + 4), 'Page %d' % (i + 1), fill='#231f20')
sheet.save(sys.argv[2])
`, work, join(out, 'contact-sheet.png')]);
console.log(`Built ${name}.pdf, ${name}-print.pdf, contact-sheet.png in brochure/out/`);
