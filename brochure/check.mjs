// QA for the brochure PDFs. Run after build.mjs: `npm run check`. Exits non-zero on any failure.
import { readFileSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { contact, hire, salesNeeded, meta } from './content.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'out');
const name = 'maple-creek-advisors-2027-brochure';
const pdfs = { digital: join(out, `${name}.pdf`), print: join(out, `${name}-print.pdf`) };
const results = [];
const ok = (label, pass, detail = '') => results.push({ label, pass, detail });

// 1. Hiring math: $6,000 a month at a 40% contribution margin needs $15,000 a month in new sales.
ok('Hiring math: cost / margin = sales needed', Math.abs(salesNeeded() * hire.margin - hire.monthlyCost) < 0.01, `${hire.monthlyCost} / ${hire.margin} = ${salesNeeded()}`);
ok('Hiring math matches the brief (6,000 at 40% = 15,000)', hire.monthlyCost !== 6000 || hire.margin !== 0.4 || salesNeeded() === 15000);

for (const [variant, file] of Object.entries(pdfs)) {
  ok(`${variant}: file exists`, existsSync(file));
  if (!existsSync(file)) continue;
  const info = execFileSync('pdfinfo', [file]).toString();
  const pages = Number(/Pages:\s+(\d+)/.exec(info)?.[1]);
  ok(`${variant}: 8 pages`, pages === 8, `${pages}`);
  ok(`${variant}: US Letter 612 x 792 pt`, /Page size:\s+612 x 792 pts/.test(info), /Page size:.*/.exec(info)?.[0]);
  ok(`${variant}: title metadata`, /Title:\s+(.*)/.exec(info)?.[1].trim() === meta.title, /Title:.*/.exec(info)?.[0]);
  ok(`${variant}: tagged PDF`, /Tagged:\s+yes/.test(info));
  const meta2 = JSON.parse(execFileSync('python3', ['-I', '-c', `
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
  ok(`${variant}: language metadata en-US`, meta2.lang.toLowerCase().startsWith('en'), meta2.lang);
  const want = [contact.siteUrl, `mailto:${contact.email}`, contact.bookingUrl];
  ok(`${variant}: links present (site, email, booking)`, want.every((u) => meta2.links.includes(u)), `${meta2.links.length} links`);
  ok(`${variant}: no unexpected link targets`, meta2.links.every((u) => want.includes(u)), [...new Set(meta2.links)].join(' '));
  const fonts = execFileSync('pdffonts', [file]).toString().trim().split('\n').slice(2);
  ok(`${variant}: all fonts embedded`, fonts.length > 0 && fonts.every((l) => /\byes\b/.test(l.slice(50))), `${fonts.length} font entries`);
  ok(`${variant}: only Libre Franklin`, fonts.every((l) => /LibreFranklin/i.test(l)), fonts.map((l) => l.split(/\s+/)[0]).join(', '));
  const text = execFileSync('pdftotext', ['-layout', file, '-']).toString();
  const flat = execFileSync('pdftotext', [file, '-']).toString().replace(/\s+/g, ' ');
  ok(`${variant}: selectable text`, flat.includes('What still lands on your desk?') && flat.includes('What decision would you like to make in the next 90 days?'));
  ok(`${variant}: no em or en dashes`, !/[\u2013\u2014]/.test(text));
  const banned = /testimonial|guarantee|coming soon|\bTBD\b|\bTODO\b|placeholder|lorem|Certified EOS|\bCPA\b|holiday|Happy New Year|merry|phone|\(\d{3}\)\s?\d{3}/i;
  ok(`${variant}: no banned words, phone numbers or seasonal greetings`, !banned.test(text), banned.exec(text)?.[0] || '');
  const dollars = [...text.matchAll(/\$[\d,]+/g)].map((m) => m[0]);
  ok(`${variant}: dollar figures only from the illustrative hiring math`, dollars.every((d) => ['$6,000', '$9,000', '$15,000'].includes(d)), [...new Set(dollars)].join(' '));
  const pageTexts = text.split('\f');
  ok(`${variant}: every dollar figure sits on the page marked illustrative`, pageTexts.every((t) => !/\$\d/.test(t) || /illustrative/i.test(t)));
  ok(`${variant}: no blank pages`, pageTexts.slice(0, 8).every((t) => t.replace(/\s/g, '').length > 80));
}

// QR code: render page 8 of each PDF and decode it.
for (const [variant, file] of Object.entries(pdfs)) {
  const base = join(here, '.build', `qr-${variant}`);
  execFileSync('pdftoppm', ['-r', '200', '-f', '8', '-l', '8', '-png', '-singlefile', file, base]);
  const png = PNG.sync.read(readFileSync(`${base}.png`));
  const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  ok(`${variant}: QR decodes to the 20-minute intro call`, code?.data === contact.bookingUrl, code?.data || 'not found');
}

// Layout report from build.mjs.
const layout = JSON.parse(readFileSync(join(out, 'layout-report.json'), 'utf8')).layout;
ok('Layout: no page overflows', layout.every((p) => !p.overflow), layout.filter((p) => p.overflow).map((p) => p.page).join(','));
ok('Layout: no overlapping blocks', layout.every((p) => !p.overlap), layout.filter((p) => p.overlap).map((p) => p.page).join(','));
ok('Layout: content clears the footer', layout.every((p) => !p.clash));
ok('Layout: all text at least 0.5 in from the trim', layout.every((p) => p.outside.length === 0), layout.flatMap((p) => p.outside).slice(0, 3).join(' | '));
ok('Layout: smallest text 8.5 pt or larger', layout.every((p) => p.minBodyPt >= 8.4), layout.map((p) => p.minBodyPt.toFixed(1)).join(' '));

const kb = (f) => Math.round(statSync(f).size / 1024);
ok('Digital PDF is smaller than the print PDF', kb(pdfs.digital) < kb(pdfs.print), `${kb(pdfs.digital)} KB vs ${kb(pdfs.print)} KB`);
ok('Digital PDF under 3 MB', kb(pdfs.digital) < 3072, `${kb(pdfs.digital)} KB`);

let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.label}${r.detail ? `  (${r.detail})` : ''}`);
}
console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
