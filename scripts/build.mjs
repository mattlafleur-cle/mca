// Builds the static site.
//   node scripts/build.mjs                  -> dist/ with clean URLs (/services/) for hosting
//   node scripts/build.mjs --mode=artifact  -> dist-artifact/ with flat files (services.html) for a private preview
import { mkdir, rm, writeFile, readdir, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import site from '../site.config.mjs';
import makeContent from '../src/content.mjs';
import { routes, createLinker, pageShell } from '../src/layout.mjs';
import * as pages from '../src/pages.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.argv.includes('--mode=artifact') ? 'artifact' : 'site';
const outDir = path.join(root, mode === 'artifact' ? 'dist-artifact' : 'dist');

function validateConfig() {
  const problems = [];
  if (site.allowIndexing && !site.canonicalDomain) problems.push('allowIndexing is true but canonicalDomain is not set.');
  if (site.canonicalDomain && !/^https:\/\/[^/]+$/.test(site.canonicalDomain))
    problems.push('canonicalDomain must look like https://www.example.com with no trailing slash.');
  if (!site.contact.recipients.length) problems.push('contact.recipients is empty; the site would have no working contact path.');
  if (site.ogImage && !existsSync(path.join(root, 'src/assets', site.ogImage))) problems.push(`ogImage ${site.ogImage} is missing from src/assets/. Run npm run og-image.`);
  if (site.analytics) problems.push('analytics is set, but no analytics integration exists yet. See README before enabling.');
  if (problems.length) {
    console.error('Configuration problems:\n- ' + problems.join('\n- '));
    process.exit(1);
  }
}

async function copyDir(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) await copyDir(src, dest);
    else if (!entry.name.endsWith('.md')) await copyFile(src, dest);
  }
}

// Automatic page dates. A page whose copy has `dated: true` gets dateModified from src/page-dates.json,
// which stores a fingerprint of the page's own copy and the day it last changed. When the copy changes, a local
// build records today's date (America/New_York) and rewrites the file, so commit it with the change. Menus,
// styling, and reviewer changes do not count as content changes. In CI the file is read, never written.
const datesFile = path.join(root, 'src/page-dates.json');
const notContent = new Set(['dateModified', 'reviewedBy', 'hideDate', 'dated']);
function applyPageDates(copy) {
  const dates = existsSync(datesFile) ? JSON.parse(readFileSync(datesFile, 'utf8')) : {};
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
  let changed = false;
  for (const route of routes(site)) {
    const c = copy[route.key];
    if (!c?.dated) continue;
    const hash = createHash('sha1').update(JSON.stringify(c, (k, v) => (notContent.has(k) ? undefined : v))).digest('hex').slice(0, 12);
    if (dates[route.key]?.hash !== hash) {
      if (process.env.CI) console.warn(`Page date: ${route.key} changed but src/page-dates.json was not updated. Run npm run build locally and commit it.`);
      dates[route.key] = { hash, date: process.env.CI ? dates[route.key]?.date || today : today };
      changed = true;
    }
    c.dateModified = dates[route.key].date;
  }
  return changed && !process.env.CI ? writeFile(datesFile, JSON.stringify(dates, null, 2) + '\n') : null;
}

async function main() {
  validateConfig();
  await rm(outDir, { recursive: true, force: true });
  const link = createLinker(site, mode);
  const copy = makeContent(site);
  await applyPageDates(copy);
  const written = [];

  for (const route of routes(site)) {
    const key = route.renderAs || route.key;
    // Pages that share a template (the Working Genius guides) name it with route.template.
    const render = pages[route.template || key];
    if (!render) throw new Error(`No renderer for page ${key}`);
    // The private preview is listed by its page title, so the entry page carries a plain name there.
    let meta = mode === 'artifact' && route.key === 'home' ? { ...copy.home, title: `${site.siteName} Preview` } : copy[key];
    let body = render({ site, link, copy, route });
    // Upcoming-event callouts on related pages (src/events-content.mjs), placed after the page's first section.
    const callout = pages.eventCallouts({ site, link, copy, key });
    if (callout) body = body.replace('</section>', `</section>\n${callout}`);
    if (route.renderAs) {
      // Style previews reuse a real page; label them so they are never mistaken for the live page.
      meta = { ...meta, title: `${route.label}: ${meta.title}`, description: `Private ${route.label.toLowerCase()}. ${meta.description}`, faq: undefined };
      body = `<aside class="news-banner" aria-label="Preview"><div class="wrap"><p><span class="news-label">Preview</span> ${route.previewNote || 'A private preview of a cleaner style, with the same content.'} <a href="${route.livePath}">Compare with the live page</a></p></div></aside>\n${body}`;
    }
    const html = pageShell({ site, link, mode, route, meta, body });
    const rel = mode === 'artifact' ? route.file : route.out;
    const file = path.join(outDir, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
    written.push(rel);
  }

  await copyDir(path.join(root, 'src/assets'), path.join(outDir, 'assets'));

  // Case aliases for printed or spoken event links. GitHub Pages paths are case-sensitive and the host
  // cannot redirect, so each alias is a tiny noindex page that forwards to the real lowercase page.
  if (mode === 'site') {
    // External short links (Matt, 2026-12-04): /cose/ forwards to the COSE session outline on results.noalumni.com.
    const aliases = [
      { out: 'JTEC/index.html', to: '/jtec/' },
      // Retired December 2026 event pages (2026-12-18) forward to their closest live pages.
      { out: 'working-genius-workshop/index.html', to: '/working-genius/' },
      { out: 'holiday-party/index.html', to: '/build/' },
      { out: 'cose/index.html', to: 'https://results.noalumni.com/cose/', title: 'Working Genius for COSE Members | Maple Creek Advisors and No Alumni', description: 'A 60 to 90 minute Working Genius session outline for COSE members.' },
    ];
    for (const a of aliases) {
      const external = /^https?:/.test(a.to);
      const target = external ? a.to : site.canonicalDomain ? `${site.canonicalDomain}${a.to}` : a.to;
      const meta = a.title ? `<meta name="description" content="${a.description}">\n<meta property="og:title" content="${a.title}">\n<meta property="og:description" content="${a.description}">\n` : '';
      const html = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>${a.title || `Redirecting to ${a.to}`}</title>\n${meta}<meta name="robots" content="noindex, nofollow">\n<meta name="mca-alias" content="${a.to}">\n<link rel="canonical" href="${target}">\n<meta http-equiv="refresh" content="0; url=${a.to}">\n</head>\n<body>\n<p><a href="${a.to}">Continue to ${a.to}</a></p>\n</body>\n</html>\n`;
      const file = path.join(outDir, a.out);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, html);
    }
  }

  // robots.txt and sitemap.xml. Before launch, pages carry noindex and robots.txt allows crawling so that
  // noindex is seen. The sitemap is built only once indexing is approved.
  if (mode === 'site') {
    const indexing = site.allowIndexing && site.canonicalDomain;
    const robots = indexing
      ? `User-agent: *\nAllow: /\n\nSitemap: ${site.canonicalDomain}/sitemap.xml\n`
      : '# Pre-launch review: every page carries a noindex meta tag. Crawling is allowed so that tag is honored.\nUser-agent: *\nAllow: /\n';
    await writeFile(path.join(outDir, 'robots.txt'), robots);
    written.push('robots.txt');
    // IndexNow key file, so search engines can verify change notifications from scripts/indexnow.mjs.
    if (indexing && site.indexNowKey) {
      await writeFile(path.join(outDir, `${site.indexNowKey}.txt`), site.indexNowKey);
      written.push(`${site.indexNowKey}.txt`);
    }
    // llms.txt: a plain-language summary that AI assistants and answer engines can read quickly.
    if (indexing) {
      const svc = routes(site).filter((r) => r.service);
      const lines = [
        `# ${site.siteName}`,
        '',
        `> ${site.tagline} ${site.location.serviceLine}`,
        '',
        `${site.siteName} is an advisory practice led by ${site.founders.map((f) => f.name).join(' and ')}. ${site.footerNote || ''}`.trim(),
        '',
        '## Services',
        ...svc.map((r) => `- [${copy[r.key].eyebrow}](${site.canonicalDomain}${r.path}): ${copy[r.key].description}`),
        ...(copy.coreValues ? [`- [${copy.coreValues.eyebrow}](${site.canonicalDomain}/core-values/): ${copy.coreValues.description}`] : []),
        `- [All services](${site.canonicalDomain}/services/)`,
        '',
        ...(routes(site).some((r) => r.template === 'wgService')
          ? [
              '## Working Genius offerings',
              `- [${copy.workingGenius.title.split(' | ')[0]}](${site.canonicalDomain}/working-genius/): ${copy.workingGenius.description}`,
              ...routes(site)
                .filter((r) => r.template === 'wgService' && r.key.startsWith('wgs-') && !r.hidden)
                .map((r) => `- [${copy[r.key].title.split(' | ')[0]}](${site.canonicalDomain}${r.path}): ${copy[r.key].description}`),
              ...routes(site)
                .filter((r) => r.template === 'caseStudy' && !r.hidden)
                .map((r) => `- [${copy[r.key].title.split(' | ')[0]}](${site.canonicalDomain}${r.path}): ${copy[r.key].description}`),
              '',
            ]
          : []),
        ...(routes(site).some((r) => r.guide)
          ? [
              '## Working Genius guides',
              ...routes(site)
                .filter((r) => r.guide)
                .map((r) => `- [${copy[r.key].headline}](${site.canonicalDomain}${r.path}): ${copy[r.key].description}`),
              '',
            ]
          : []),
        ...(routes(site).some((r) => r.article)
          ? [
              '## Guides for owners',
              ...routes(site)
                .filter((r) => r.article && !r.hidden)
                .map((r) => `- [${copy[r.key].headline}](${site.canonicalDomain}${r.path}): ${copy[r.key].description}`),
              '',
            ]
          : []),
        ...(routes(site).some((r) => r.key === 'physicianPractices' && !r.hidden)
          ? ['## For physician practice owners', `- [${copy.physicianPractices.title.split(' | ')[0]}](${site.canonicalDomain}/physician-practices/): ${copy.physicianPractices.description}`, '']
          : []),
        '## About',
        `- [Josh Muller, Matt LaFleur, and Greg Snyder](${site.canonicalDomain}/about/)`,
        `- [How we work](${site.canonicalDomain}/how-we-work/)`,
        `- [BUILD owner community](${site.canonicalDomain}/build/)`,
        '',
        '## Areas served',
        `${(site.location.areasServed || []).join(', ')}, and communities across ${site.location.region}, with clients across the country and around the world.`,
        '',
        '## Contact',
        site.bookingUrl ? `- Schedule a conversation: ${site.bookingUrl}` : `- Contact: ${site.canonicalDomain}/contact/`,
        `- Email: ${site.contact.recipients.join(', ')}`,
        '',
      ];
      await writeFile(path.join(outDir, 'llms.txt'), lines.join('\n'));
      written.push('llms.txt');
      const urls = routes(site)
        .filter((r) => !r.hidden)
        // lastmod only where the page date is tracked (dated: true); Google ignores guessed dates, so others omit it.
        .map((r) => {
          const lastmod = copy[r.key]?.dateModified;
          return `  <url><loc>${site.canonicalDomain}${r.path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
        })
        .join('\n');
      await writeFile(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      written.push('sitemap.xml');
    }
  }

  let bytes = 0;
  for (const rel of written) bytes += (await stat(path.join(outDir, rel))).size;
  console.log(`Built ${written.length} files (${(bytes / 1024).toFixed(1)} KB of HTML/text) into ${path.relative(root, outDir)}/ [${mode} mode]`);
  if (!site.allowIndexing) console.log('Indexing is OFF: every page carries noindex.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
