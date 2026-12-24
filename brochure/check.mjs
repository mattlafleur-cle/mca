// QA for the trifold PDFs. Run after build.mjs: `npm run check`. Exits non-zero on any failure.
import { readFileSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { contact, meta } from './content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'out');
const name = 'maple-creek-advisors-2027-trifold';
const pdfs = { digital: join(out, `${name}.pdf`), print: join(out, `${name}-print.pdf`) };
const results = [];
const ok = (label, pass, detail = '') => results.push({ label, pass, detail });

for (const [variant, file] of Object.entries(pdfs)) {
  ok(`${variant}: file exists`, existsSync(file));
  if (!existsSync(file)) continue;
  const info = execFileSync('pdfinfo', [file]).toString();
  const pages = Number(/Pages:\s+(\d+)/.exec(info)?.[1]);
  ok(`${variant}: 2 pages (outside and inside)`, pages === 2, `${pages}`);
  ok(`${variant}: US Letter landscape 792 x 612 pt`, /Page size:\s+792 x 612 pts/.test(info), /Page size:.*/.exec(info)?.[0]);
  ok(`${variant}: title metadata`, /Title:\s+(.*)/.exec(info)?.[1].trim() === meta.title, /Title:.*/.exec(info)?.[0]);
  ok(`${variant}: tagged PDF`, /Tagged:\s+yes/.test(info));
  const pdfMeta = JSON.parse(execFileSync('python3', ['-I', '-c', `
import sys, json
from pypdf import PdfReader
r = PdfReader(sys.argv[1])
root = r.trailer['/Root']
links = []
for p in r.pages:
    for a in p.get('/Annots') or []:
        a = a.get_object()
        if a.get('/A') and a['/A'].get('/URI'): links.append(str(a['/A']['/URI']))
print(json.dumps({'lang': str(root.get('/Lang', '')), 'links': links}))
`, file]).toString());
  ok(`${variant}: language metadata en-US`, pdfMeta.lang.toLowerCase().startsWith('en'), pdfMeta.lang);
  const want = [contact.siteUrl, `mailto:${contact.email}`, contact.bookingUrl, 'https://buildowners.com/'];
  ok(`${variant}: links present (site, email, booking, BUILD)`, want.every((u) => pdfMeta.links.includes(u)), `${pdfMeta.links.length} links`);
  ok(`${variant}: no unexpected link targets`, pdfMeta.links.every((u) => want.includes(u)), [...new Set(pdfMeta.links)].join(' '));
  const fonts = execFileSync('pdffonts', [file]).toString().trim().split('\n').slice(2);
  ok(`${variant}: all fonts embedded`, fonts.length > 0 && fonts.every((l) => /\byes\b/.test(l.slice(50))), `${fonts.length} font entries`);
  ok(`${variant}: only Libre Franklin`, fonts.every((l) => /LibreFranklin/i.test(l)), [...new Set(fonts.map((l) => l.split(/\s+/)[0].replace(/^[A-Z]+\+/, '')))].join(', '));
  const text = execFileSync('pdftotext', ['-layout', file, '-']).toString();
  const flat = execFileSync('pdftotext', [file, '-']).toString().replace(/\s+/g, ' ');
  ok(`${variant}: selectable text`, flat.includes('What still lands on your desk?') && flat.includes('What decision would you like to make in the next 90 days?'));
  ok(`${variant}: no em or en dashes`, !/[\u2013\u2014]/.test(text));
  const banned = /testimonial|guarantee|coming soon|\bTBD\b|\bTODO\b|placeholder|lorem|Certified EOS|\bCPA\b|holiday|Happy New Year|merry|phone|discount|percent off|\d+%|\(\d{3}\)\s?\d{3}/i;
  ok(`${variant}: no banned words, discounts, phone numbers or seasonal greetings`, !banned.test(text), banned.exec(text)?.[0] || '');
  ok(`${variant}: no prices`, !/\$\s?\d/.test(text), /\$\s?\d[\d,]*/.exec(text)?.[0] || '');
  ok(`${variant}: no illustrative owner example`, !/illustrative|Sample Company|Can we afford to hire/i.test(text));
  ok(`${variant}: no blank sides`, text.split('\f').slice(0, 2).every((t) => t.replace(/\s/g, '').length > 200));
}

// QR code on the outside back panel: render page 1 and decode.
for (const [variant, file] of Object.entries(pdfs)) {
  const base = join(here, '.build', `qr-${variant}`);
  execFileSync('pdftoppm', ['-r', '200', '-f', '1', '-l', '1', '-png', '-singlefile', file, base]);
  const png = PNG.sync.read(readFileSync(`${base}.png`));
  const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  ok(`${variant}: QR decodes to the 20-minute intro call`, code?.data === contact.bookingUrl, code?.data || 'not found');
}

// Layout report from build.mjs.
const layout = JSON.parse(readFileSync(join(out, 'layout-report.json'), 'utf8')).layout;
const tag = (p) => `${p.side} ${p.panel}`;
ok('Layout: six panels', layout.length === 6);
ok('Layout: panel widths sum to 11 in on each side', ['outside', 'inside'].every((s) => Math.abs(layout.filter((p) => p.side === s).reduce((a, p) => a + p.widthIn, 0) - 11) < 0.01));
ok('Layout: fold-in panel is the narrow one (3.625 in)', layout.find((p) => p.side === 'outside' && p.panel === 1).widthIn === 3.625 && layout.find((p) => p.side === 'inside' && p.panel === 3).widthIn === 3.625);
ok('Layout: no panel overflows', layout.every((p) => !p.overflow), layout.filter((p) => p.overflow).map(tag).join(', '));
ok('Layout: no overlapping blocks', layout.every((p) => !p.overlap), layout.filter((p) => p.overlap).map(tag).join(', '));
ok('Layout: text 0.5 in from sheet edges and 0.3 in from folds', layout.every((p) => p.outside.length === 0), layout.flatMap((p) => p.outside).slice(0, 3).join(' | '));
ok('Layout: smallest text 8 pt or larger', layout.every((p) => p.minPt >= 7.9), layout.map((p) => p.minPt.toFixed(1)).join(' '));
ok('Layout: body text 9 pt or larger', layout.every((p) => p.minBodyPt === null || p.minBodyPt >= 8.9), layout.map((p) => p.minBodyPt?.toFixed(1) ?? '-').join(' '));

const kb = (f) => Math.round(statSync(f).size / 1024);
ok('Digital PDF is smaller than the print PDF', kb(pdfs.digital) < kb(pdfs.print), `${kb(pdfs.digital)} KB vs ${kb(pdfs.print)} KB`);
ok('Digital PDF under 2 MB', kb(pdfs.digital) < 2048, `${kb(pdfs.digital)} KB`);

let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.label}${r.detail ? `  (${r.detail})` : ''}`);
}
console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
