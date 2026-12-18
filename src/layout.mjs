// Shared page shell, header, footer, and small components.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import workingGeniusGuides, { typeSlugs, industrySlugs } from './working-genius-guides-content.mjs';
import wgServicesContent, { wgServiceSlugs } from './wg-services-content.mjs';
import caseStudiesContent, { caseStudySlugs } from './case-studies-content.mjs';
import guidesContent, { guideSlugs } from './guides-content.mjs';

export const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Owner guides under /guides/ (src/guides-content.mjs), rendered by the shared guideArticle template.
function ownerGuideRoutes(site) {
  const guides = guidesContent(site);
  return guideSlugs.map((slug) => {
    const g = guides[`guide-${slug}`];
    return {
      key: `guide-${slug}`,
      label: g.headline,
      path: `/guides/${slug}/`,
      file: `guides-${slug}.html`,
      out: `guides/${slug}/index.html`,
      standalone: true,
      template: 'guideArticle',
      parent: 'guides',
      article: true,
    };
  });
}

// Route table. `path` is the clean production URL; `file` is the flat file used for the artifact preview.
function guideRoutes(site) {
  const guides = workingGeniusGuides(site);
  return [...typeSlugs, ...industrySlugs].map((slug) => {
    const g = guides[`wg-${slug}`];
    return {
      key: `wg-${slug}`,
      // Types use their name (Wonder); industries drop the 'Working Genius for' prefix (Construction and the trades).
      label: g.name || g.headline.replace(/^Working Genius for /, '').replace(/^./, (ch) => ch.toUpperCase()),
      path: `/working-genius/${slug}/`,
      file: `working-genius-${slug}.html`,
      out: `working-genius/${slug}/index.html`,
      standalone: true,
      guide: g.template === 'wgType' ? 'type' : 'industry',
      template: g.template,
      parent: 'workingGenius',
    };
  });
}

// Working Genius service pages (keynote speaker, retreats, virtual, physician practices), under /working-genius/.
function wgServiceRoutes(site) {
  const pages = wgServicesContent(site);
  return wgServiceSlugs.map((slug) => ({
    key: `wgs-${slug}`,
    label: pages[`wgs-${slug}`].label,
    path: `/working-genius/${slug}/`,
    file: `working-genius-${slug}.html`,
    out: `working-genius/${slug}/index.html`,
    standalone: true,
    template: 'wgService',
    parent: 'workingGenius',
  }));
}

// Case studies (/case-studies/ and one page per engagement).
function caseStudyRoutes(site) {
  const pages = caseStudiesContent(site);
  return [
    { key: 'caseStudies', label: 'Case studies', path: '/case-studies/', file: 'case-studies.html', out: 'case-studies/index.html', standalone: true, footer: true },
    ...caseStudySlugs.map((slug) => ({
      key: `cs-${slug}`,
      label: pages[`cs-${slug}`].label,
      path: `/case-studies/${slug}/`,
      file: `case-studies-${slug}.html`,
      out: `case-studies/${slug}/index.html`,
      standalone: true,
      template: 'caseStudy',
      parent: 'caseStudies',
    })),
  ];
}

export function routes(site) {
  const list = [
    { key: 'home', label: 'Home', path: '/', file: 'index.html', out: 'index.html' },
    { key: 'services', label: 'Services', path: '/services/', file: 'services.html', out: 'services/index.html' },
    // Dedicated service pages: linked from Services, Home, and the footer, not the top menu.
    { key: 'coaching', label: 'Business coaching', path: '/business-coaching/', file: 'business-coaching.html', out: 'business-coaching/index.html', service: true },
    { key: 'fractionalCfo', label: 'Fractional CFO', path: '/fractional-cfo/', file: 'fractional-cfo.html', out: 'fractional-cfo/index.html', service: true },
    { key: 'advisory', label: 'Business advisory', path: '/business-advisory/', file: 'business-advisory.html', out: 'business-advisory/index.html', service: true },
    { key: 'sell', label: 'Selling your business', path: '/sell-your-business/', file: 'sell-your-business.html', out: 'sell-your-business/index.html', service: true },
    { key: 'speaking', label: 'Speaking', path: '/speaking/', file: 'speaking.html', out: 'speaking/index.html', service: true },
    // Grow pages: in the top menu under "Grow", in the footer services list, and indexed.
    { key: 'growTeam', label: 'Grow your team', path: '/grow-your-team/', file: 'grow-your-team.html', out: 'grow-your-team/index.html', service: true, grow: true },
    { key: 'growBusiness', label: 'Grow your business', path: '/grow-your-business/', file: 'grow-your-business.html', out: 'grow-your-business/index.html', service: true, grow: true },
    { key: 'growFinance', label: 'Grow your financial ops', path: '/grow-financial-ops/', file: 'grow-financial-ops.html', out: 'grow-financial-ops/index.html', service: true, grow: true },
    { key: 'workingGenius', label: 'Working Genius', path: '/working-genius/', file: 'working-genius.html', out: 'working-genius/index.html', service: true, grow: true },
    { key: 'howWeWork', label: 'How We Work', path: '/how-we-work/', file: 'how-we-work.html', out: 'how-we-work/index.html' },
    { key: 'about', label: 'About', path: '/about/', file: 'about.html', out: 'about/index.html' },
    { key: 'build', label: 'BUILD', path: '/build/', file: 'build.html', out: 'build/index.html' },
    { key: 'contact', label: 'Contact', path: '/contact/', file: 'contact.html', out: 'contact/index.html' },
    // Standalone page for churches: published and indexed, but not linked from the menu, footer, or Home.
    { key: 'church', label: 'Churches', path: '/church/', file: 'church.html', out: 'church/index.html', standalone: true },
    { key: 'carts', label: 'Golf cart businesses', path: '/carts/', file: 'carts.html', out: 'carts/index.html', standalone: true },
    // Interactive tools: indexed, in the sitemap, and listed under the Tools menu.
    { key: 'assessment', label: 'Owner Freedom Assessment', path: '/owner-freedom-assessment/', file: 'owner-freedom-assessment.html', out: 'owner-freedom-assessment/index.html', standalone: true, tool: true },
    { key: 'timeBack', label: 'Owner Freedom Calculator', path: '/owner-freedom-calculator/', file: 'owner-freedom-calculator.html', out: 'owner-freedom-calculator/index.html', standalone: true, tool: true },
    { key: 'profit', label: 'Profit Levers Calculator', path: '/profit-levers-calculator/', file: 'profit-levers-calculator.html', out: 'profit-levers-calculator/index.html', standalone: true, tool: true },
    { key: 'noAlumni', label: 'Maple Creek Advisors and No Alumni', path: '/no-alumni/', file: 'no-alumni.html', out: 'no-alumni/index.html', standalone: true },
    { key: 'announcement', label: 'Announcement', path: '/announcement/', file: 'announcement.html', out: 'announcement/index.html', standalone: true },
    { key: 'onboarding', label: 'Onboarding', path: '/onboarding/', file: 'onboarding.html', out: 'onboarding/index.html', hidden: true, noindex: true },
    { key: 'clients', label: 'Client updates', path: '/client-updates/', file: 'client-updates.html', out: 'client-updates/index.html', hidden: true, noindex: true },
    { key: 'brands', label: 'Family of brands', path: '/brands/', file: 'brands.html', out: 'brands/index.html', hidden: true, noindex: true },
    // Event page for Josh's J-TEC session (2026-11-11). Unlisted and noindex; /JTEC/ redirects here (see scripts/build.mjs).
    { key: 'jtec', label: 'J-TEC', path: '/jtec/', file: 'jtec.html', out: 'jtec/index.html', hidden: true, noindex: true },
    // Proposal for the Greater Akron Chamber leadership retreat (January 2027). Unlisted and noindex; share the link directly.
    { key: 'gacLeaders', label: 'Working Genius for Greater Akron Chamber leaders', path: '/gac-leaders-working-genius/', file: 'gac-leaders-working-genius.html', out: 'gac-leaders-working-genius/index.html', hidden: true, noindex: true },
    // Working Genius guides: one page per type and per industry, under /working-genius/. Indexed and in the
    // sitemap; reached from the Working Genius page. `template` names the shared renderer in src/pages.mjs.
    ...guideRoutes(site),
    // December 2026 events. Indexed and linked from the home page; retire after the events (drop the routes and the
    // home cards, or mark them hidden) so past events do not linger.
    { key: 'workshop', label: 'Working Genius Workshop', path: '/working-genius-workshop/', file: 'working-genius-workshop.html', out: 'working-genius-workshop/index.html', standalone: true, template: 'eventPage' },
    { key: 'holidayParty', label: 'Holiday Party', path: '/holiday-party/', file: 'holiday-party.html', out: 'holiday-party/index.html', standalone: true, template: 'eventPage' },
    // Physician practice page and owner guides (published 2026-11-18). Indexed, in the sitemap, and in the footer.
    { key: 'physicianPractices', label: 'Physician practices', path: '/physician-practices/', file: 'physician-practices.html', out: 'physician-practices/index.html', standalone: true, footer: true },
    { key: 'bookJosh', label: 'Book with Josh', path: '/book-with-josh/', file: 'book-with-josh.html', out: 'book-with-josh/index.html', standalone: true, template: 'bookingPage' },
    // Hidden and unindexed until Matt's booking links replace the placeholders in src/booking-content.mjs.
    { key: 'bookMatt', label: 'Book with Matt', path: '/book-with-matt/', file: 'book-with-matt.html', out: 'book-with-matt/index.html', hidden: true, noindex: true, template: 'bookingPage' },
    { key: 'guides', label: 'Guides', path: '/guides/', file: 'guides.html', out: 'guides/index.html', standalone: true, footer: true },
    ...caseStudyRoutes(site),
    // Core values, mission, and vision (drafted 2026-12-10). Shares the wgService renderer.
    { key: 'coreValues', label: 'Core values, mission, and vision', path: '/core-values/', file: 'core-values.html', out: 'core-values/index.html', standalone: true, footer: true, template: 'wgService' },
    ...wgServiceRoutes(site),
    ...ownerGuideRoutes(site),
    { key: 'notFound', label: 'Page not found', path: '/404.html', file: '404.html', out: '404.html', hidden: true },
  ];
  return list.filter((r) => r.key !== 'build' || site.build.showPage);
}

export function createLinker(site, mode) {
  const table = Object.fromEntries(routes(site).map((r) => [r.key, r]));
  return {
    has: (key) => Boolean(table[key]),
    page(key, anchor) {
      const r = table[key];
      if (!r) throw new Error(`Unknown page: ${key}`);
      const base = mode === 'artifact' ? r.file : r.path;
      return anchor ? `${base}#${anchor}` : base;
    },
    // Primary call to action: the booking page when one is configured, otherwise the Contact page.
    cta() {
      return site.bookingUrl || this.page('contact');
    },
    ctaText() {
      return site.bookingUrl ? 'Schedule a conversation' : 'Start a conversation';
    },
    asset(file) {
      return mode === 'artifact' ? `assets/${file}` : `/assets/${file}`;
    },
    // Asset URL with a short fingerprint of the file's contents, so browsers fetch a fresh copy
    // whenever the file changes instead of reusing a cached one alongside newer pages.
    versioned(file) {
      const hash = createHash('sha1').update(readFileSync(new URL(`./assets/${file}`, import.meta.url))).digest('hex').slice(0, 8);
      return `${this.asset(file)}?v=${hash}`;
    },
  };
}

export function mailtoHref(site, topic) {
  const to = site.contact.recipients.join(',');
  const subject = encodeURIComponent(topic ? `${site.contact.emailSubject}: ${topic}` : site.contact.emailSubject);
  return `mailto:${to}?subject=${subject}`;
}

// Deterministic contour lines, drawn as smooth open paths. Used as a quiet creek or map motif.
export function contourSvg({ width = 640, height = 520, lines = 11, seed = 3, className = 'contours' } = {}) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const waves = Array.from({ length: 3 }, () => ({ a: 10 + rand() * 26, f: 0.6 + rand() * 1.6, p: rand() * Math.PI * 2 }));
  const paths = [];
  for (let i = 0; i < lines; i++) {
    const baseY = (height / (lines + 1)) * (i + 1);
    const drift = (i - lines / 2) * 0.12;
    const pts = [];
    for (let x = -20; x <= width + 20; x += 32) {
      const t = x / width;
      let y = baseY + drift * x * 0.35;
      for (const w of waves) y += w.a * Math.sin(t * Math.PI * 2 * w.f + w.p + i * 0.22);
      pts.push([x, y]);
    }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let j = 1; j < pts.length; j++) {
      const [x0, y0] = pts[j - 1];
      const [x1, y1] = pts[j];
      const mx = (x0 + x1) / 2;
      d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${mx.toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` T${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    const accent = i === Math.floor(lines / 2);
    paths.push(`<path d="${d}"${accent ? ' class="contour-accent"' : ''}/>`);
  }
  return `<svg class="${className}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${paths.join('')}</svg>`;
}

// Two lanes (people and numbers) that meet in one plan. Labels are real text so they scale.
export function lanesDiagram({ owner = false } = {}) {
  if (owner) {
    // Three lanes (home page): the owner, the people, and the numbers join into one plan.
    return `<figure class="lanes">
  <svg viewBox="0 0 560 300" role="img" aria-labelledby="lanes-title">
    <title id="lanes-title">Three lines, labeled the owner, the people, and the numbers, start apart and join into a single line labeled one plan.</title>
    <path class="lane lane-owner" d="M24 40 C 190 40, 250 150, 360 150"/>
    <path class="lane lane-people" d="M24 150 L 360 150"/>
    <path class="lane lane-numbers" d="M24 260 C 190 260, 250 150, 360 150"/>
    <path class="lane lane-plan" d="M360 150 L 536 150"/>
    <circle class="lane-dot" cx="24" cy="40" r="6"/>
    <circle class="lane-dot" cx="24" cy="150" r="6"/>
    <circle class="lane-dot" cx="24" cy="260" r="6"/>
    <circle class="lane-join" cx="360" cy="150" r="9"/>
    <text x="40" y="26" class="lane-label">The owner</text>
    <text x="40" y="136" class="lane-label">The people</text>
    <text x="40" y="290" class="lane-label">The numbers</text>
    <text x="536" y="134" class="lane-label" text-anchor="end">One plan</text>
  </svg>
</figure>`;
  }
  return `<figure class="lanes">
  <svg viewBox="0 0 560 240" role="img" aria-labelledby="lanes-title">
    <title id="lanes-title">Two lines, one labeled the people side and one labeled the numbers side, start apart and join into a single line labeled one plan.</title>
    <path class="lane lane-people" d="M24 48 C 190 48, 250 120, 360 120"/>
    <path class="lane lane-numbers" d="M24 192 C 190 192, 250 120, 360 120"/>
    <path class="lane lane-plan" d="M360 120 L 536 120"/>
    <circle class="lane-dot" cx="24" cy="48" r="6"/>
    <circle class="lane-dot" cx="24" cy="192" r="6"/>
    <circle class="lane-join" cx="360" cy="120" r="9"/>
    <text x="40" y="34" class="lane-label">The people side</text>
    <text x="40" y="224" class="lane-label">The numbers side</text>
    <text x="536" y="104" class="lane-label" text-anchor="end">One plan</text>
  </svg>
</figure>`;
}

// The Maple Creek Advisors badge. Decorative here (alt=""), because the name is always written out beside it.
// The header uses the "MAPLE CREEK" badge (logo-header.png, 4x for sharp screens); everywhere else uses the full badge.
function logoImg(link, size, file = 'logo.svg') {
  const h = size, w = Math.round((size * 108) / 116);
  return `<img class="logo-mark" src="${esc(link.asset(file))}" width="${w}" height="${h}" alt="">`;
}

export function ctaButton(link, { variant = 'primary', text } = {}) {
  const href = link.cta();
  const external = /^https?:/.test(href) ? ' rel="noopener"' : '';
  return `<a class="button button-${variant}" href="${esc(href)}"${external}>${esc(text || link.ctaText())}</a>`;
}

function header(site, link, current) {
  const items = routes(site).filter((r) => !r.hidden && !r.service && !r.standalone && r.key !== 'home' && r.key !== 'contact');
  // "Grow" and "Tools" are disclosure menus: <details> keeps them usable without JavaScript and by keyboard.
  const group = (label, list) =>
    list.length
      ? `<li class="nav-group"><details${list.some((r) => r.key === current) ? ' class="is-current"' : ''}><summary>${esc(label)}</summary><ul>${list
          .map((r) => `<li><a href="${esc(link.page(r.key))}"${r.key === current ? ' aria-current="page"' : ''}>${esc(r.label)}</a></li>`)
          .join('')}</ul></details></li>`
      : '';
  const menus = group('Grow', routes(site).filter((r) => r.grow)) + group('Tools', routes(site).filter((r) => r.tool));
  const navItems = items
    .map((r) => `<li><a href="${esc(link.page(r.key))}"${r.key === current ? ' aria-current="page"' : ''}>${esc(r.label)}</a></li>${r.key === 'services' ? menus : ''}`)
    .join('');
  return `<header class="site-header">
  <div class="wrap header-inner">
    <a class="wordmark" href="${esc(link.page('home'))}"${current === 'home' ? ' aria-current="page"' : ''}>${logoImg(link, 48, 'logo-header.png')}<span>${esc(site.siteName)}</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <ul>${navItems}</ul>
      ${ctaButton(link).replace('class="button button-primary"', 'class="button button-primary nav-cta"')}
    </nav>
  </div>
</header>`;
}

function footer(site, link) {
  const items = routes(site).filter((r) => !r.hidden && !r.service && !r.standalone);
  const services = routes(site).filter((r) => r.service || r.footer);
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="wrap footer-inner">
    <div class="footer-brand">
      <p class="footer-name">${logoImg(link, 72)}<span>${esc(site.siteName)}</span></p>
      <p>${esc(site.tagline)}</p>
      <p>${esc(site.location.serviceLine)}</p>
    </div>
    <nav class="footer-nav" aria-label="Footer">
      <ul>${items.map((r) => `<li><a href="${esc(link.page(r.key))}">${esc(r.label)}</a></li>`).join('')}</ul>
      <ul>${services.map((r) => `<li><a href="${esc(link.page(r.key))}">${esc(r.label)}</a></li>`).join('')}</ul>
    </nav>
    <div class="footer-contact">
      <p class="footer-label">Email</p>
      <ul>${site.contact.recipients.map((e) => `<li><a href="mailto:${esc(e)}">${esc(e)}</a></li>`).join('')}</ul>
    </div>
  </div>
  ${site.location.showAreasInFooter && site.location.areasServed?.length ? `<div class="wrap footer-areas"><p><span class="footer-label">Areas we serve</span> ${esc(site.location.areasServed.join(', '))}, and communities across ${esc(site.location.region)}.</p></div>` : ''}
  <div class="wrap footer-base"><p>&copy; ${year} ${esc(site.siteName)}</p>${site.footerNote ? `<p>${esc(site.footerNote)}</p>` : ''}</div>
</footer>`;
}

// Structured data (schema.org JSON-LD) so search engines and AI tools can identify the business,
// its founders, its services, and where it works. No street address or phone until they are confirmed.
export function structuredData(site, route, meta) {
  if (!site.canonicalDomain) return [];
  const base = site.canonicalDomain;
  const orgId = `${base}/#organization`;
  const person = (f) => ({
    '@type': 'Person',
    '@id': `${base}/about/#${f.id}`,
    name: f.name,
    jobTitle: f.role,
    url: `${base}/about/#${f.id}`,
    ...(f.photo ? { image: `${base}/assets/${f.photo.src}` } : {}),
    worksFor: { '@id': orgId },
    ...(f.knowsAbout?.length ? { knowsAbout: f.knowsAbout } : {}),
    ...(f.credentials?.length
      ? {
          hasCredential: f.credentials.map((c) => ({
            '@type': 'EducationalOccupationalCredential',
            name: c.name,
            ...(c.category ? { credentialCategory: c.category } : {}),
            recognizedBy: { '@type': 'Organization', name: c.recognizedBy.name, url: c.recognizedBy.url },
          })),
        }
      : {}),
    // Other organizations a person belongs to, such as one they co-founded. Not sameAs: they are separate entities.
    ...(f.affiliations?.length ? { affiliation: f.affiliations.map((a) => ({ '@type': 'Organization', name: a.name, url: a.url })) } : {}),
    ...(site.profiles?.[f.id] ? { sameAs: [site.profiles[f.id]] } : {}),
  });
  const areaList = (towns) => [
    { '@type': 'AdministrativeArea', name: `${site.location.region}` },
    ...(towns || []).map((town) => ({ '@type': 'City', name: `${town}, Ohio` })),
  ];
  const areas = areaList(site.location.areasServed);
  const org = {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: site.siteName,
    url: `${base}/`,
    description: site.tagline,
    image: site.ogImage ? `${base}/assets/${site.ogImage}` : undefined,
    logo: `${base}/assets/logo-512.png`,
    areaServed: areas,
    location: (site.location.offices || []).map((town) => ({
      '@type': 'Place',
      name: `${site.siteName}, ${town}`,
      address: { '@type': 'PostalAddress', addressLocality: town, addressRegion: 'OH', addressCountry: 'US' },
    })),
    founder: site.founders.map(person),
    ...(site.team?.length ? { employee: site.team.map(person) } : {}),
    // BUILD is a Maple Creek Advisors program with its own site; linked as a brand, not as the same entity.
    ...(site.build?.url ? { brand: [{ '@type': 'Brand', name: 'BUILD', url: site.build.url }] } : {}),
    knowsAbout: ['Business coaching', 'Fractional CFO services', 'Business advisory', 'Strategic planning', 'Leadership team facilitation', 'Financial reporting', 'Cash flow forecasting'],
    ...(site.bookingUrl ? { potentialAction: { '@type': 'ScheduleAction', target: site.bookingUrl, name: 'Schedule a conversation' } } : {}),
  };
  const graph = [org, { '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}/`, name: site.siteName, publisher: { '@id': orgId } }];
  if ((route.service || route.standalone) && meta.serviceType) {
    graph.push({
      '@type': 'Service',
      '@id': `${base}${route.path}#service`,
      name: meta.serviceType,
      serviceType: meta.serviceType,
      description: meta.description,
      provider: { '@id': orgId },
      areaServed: meta.areaServedWide
        ? [{ '@type': 'Country', name: 'United States' }, { '@type': 'Place', name: 'Worldwide' }]
        : meta.areaServed ? areaList(meta.areaServed) : areas,
      ...(meta.areaServedWide ? { availableChannel: [{ '@type': 'ServiceChannel', name: 'In person at the client\u2019s location, anywhere' }, { '@type': 'ServiceChannel', name: 'Live online' }] } : {}),
      url: `${base}${route.path}`,
    });
  }
  // Services page: the full service catalog, and the free tools, as structured data.
  if (route.key === 'services' && meta.glance?.length) {
    const table = Object.fromEntries(routes(site).map((r) => [r.key, r]));
    const url = (it) => (it.key && table[it.key] ? `${base}${table[it.key].path}` : `${base}${route.path}#${it.anchor}`);
    org.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: `${site.siteName} services`,
      itemListElement: meta.glance.map((g) => ({
        '@type': 'OfferCatalog',
        name: g.need,
        itemListElement: g.items.map((it) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: it.text, url: url(it), provider: { '@id': orgId } } })),
      })),
    };
    const tools = (meta.toolsLinks || []).filter((t) => table[t.key]);
    if (tools.length) {
      graph.push({
        '@type': 'ItemList',
        '@id': `${base}${route.path}#tools`,
        name: 'Free tools for business owners',
        itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.text, url: `${base}${table[t.key].path}` })),
      });
    }
  }
  // No Alumni page: No Alumni as its own organization (not sameAs), with its co-founders linked by person id.
  if (route.key === 'noAlumni') {
    graph.push({
      '@type': 'Organization',
      '@id': 'https://www.noalumni.com/#organization',
      name: 'No Alumni',
      url: 'https://www.noalumni.com/',
      description: 'A Northeast Ohio company and movement that celebrates every path to success and helps teams, schools, and organizations build workplaces where people thrive.',
      founder: ['greg', 'matt'].map((id) => ({ '@id': `${base}/about/#${id}` })),
    });
  }
  // Event pages: one upcoming Event node. Town only, no street (scripts/check.mjs keeps addresses out of structured data).
  if (meta.event && meta.venue) {
    graph.push({
      '@type': 'Event',
      '@id': `${base}${route.path}#event`,
      name: meta.event.name,
      description: meta.description,
      startDate: meta.event.start,
      endDate: meta.event.end,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: meta.venue.name, address: { '@type': 'PostalAddress', addressLocality: meta.venue.town, addressRegion: meta.venue.region, addressCountry: 'US' } },
      organizer: { '@id': orgId },
      url: `${base}${route.path}`,
      ...(meta.ogImage ? { image: `${base}/assets/${meta.ogImage}` } : {}),
      ...(meta.event.performers?.length ? { performer: meta.event.performers.map((id) => ({ '@id': `${base}/about/#${id}` })) } : {}),
      ...(meta.event.free ? { isAccessibleForFree: true } : {}),
      offers: {
        '@type': 'Offer',
        price: meta.event.price || '0',
        priceCurrency: 'USD',
        availability: meta.event.availability || 'https://schema.org/InStock',
        url: meta.event.offerUrl || `${base}${route.path}#register`,
        ...(meta.event.validThrough ? { validThrough: meta.event.validThrough } : {}),
      },
    });
  }
  // Speaking page: past sessions with full details as Event nodes, with the speaker as performer.
  // Town only, no street: scripts/check.mjs keeps street addresses out of structured data.
  if (route.key === 'speaking') {
    for (const r of (meta.recent || []).filter((x) => x.isoDate && x.venue)) {
      // Performers: speaker ids when a session has more than one presenter, else the speaker's name.
      const everyone = [...site.founders, ...(site.team || [])];
      const performers = r.speakerIds ? r.speakerIds.map((id) => everyone.find((x) => x.id === id)).filter(Boolean) : everyone.filter((x) => x.name === r.speaker);
      graph.push({
        '@type': 'Event',
        name: `${r.title}, ${r.event}`,
        startDate: r.isoDate,
        ...(r.isoEnd ? { endDate: r.isoEnd } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: r.venue, address: { '@type': 'PostalAddress', addressLocality: r.place.split(',')[0], addressRegion: r.region || 'OH', addressCountry: 'US' } },
        description: r.detail,
        ...(performers.length ? { performer: performers.length === 1 ? { '@id': `${base}/about/#${performers[0].id}` } : performers.map((x) => ({ '@id': `${base}/about/#${x.id}` })) } : {}),
      });
    }
  }
  // Pages under a parent (the Working Genius guides): a breadcrumb trail, and for type pages a defined term.
  if (route.parent) {
    const table = Object.fromEntries(routes(site).map((r) => [r.key, r]));
    const parent = table[route.parent];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${base}${route.path}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: parent.label, item: `${base}${parent.path}` },
        { '@type': 'ListItem', position: 3, name: route.label, item: `${base}${route.path}` },
      ],
    });
    if (route.guide === 'type') {
      graph.push({
        '@type': 'DefinedTerm',
        '@id': `${base}${route.path}#term`,
        name: `${meta.name} (The 6 Types of Working Genius)`,
        description: meta.answer,
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'The 6 Types of Working Genius' },
      });
    }
  }
  // Dated, attributed pages: a WebPage node with last-modified date and reviewers (people by id).
  if (meta.dateModified) {
    const people = [...site.founders, ...(site.team || [])];
    const reviewers = (meta.reviewedBy || []).filter((id) => people.some((p) => p.id === id));
    graph.push({
      '@type': 'WebPage',
      '@id': `${base}${route.path}#webpage`,
      url: `${base}${route.path}`,
      name: meta.title,
      description: meta.description,
      dateModified: meta.dateModified,
      isPartOf: { '@id': `${base}/#website` },
      about: route.guide === 'type' ? { '@id': `${base}${route.path}#term` } : meta.serviceType ? { '@id': `${base}${route.path}#service` } : { '@id': orgId },
      ...(route.parent ? { breadcrumb: { '@id': `${base}${route.path}#breadcrumb` } } : {}),
      ...(reviewers.length ? { reviewedBy: reviewers.map((id) => ({ '@id': `${base}/about/#${id}` })) } : {}),
    });
  }
  // Owner guides: an Article attributed to the reviewing team members.
  if (route.article) {
    const people = [...site.founders, ...(site.team || [])];
    const authors = (meta.reviewedBy || []).filter((id) => people.some((p) => p.id === id));
    graph.push({
      '@type': 'Article',
      '@id': `${base}${route.path}#article`,
      headline: meta.headline,
      description: meta.description,
      url: `${base}${route.path}`,
      ...(meta.dateModified ? { dateModified: meta.dateModified } : {}),
      ...(authors.length ? { author: authors.map((id) => ({ '@id': `${base}/about/#${id}` })) } : {}),
      publisher: { '@id': orgId },
      mainEntityOfPage: { '@id': `${base}${route.path}#webpage` },
    });
  }
  if (meta.datePublished) {
    graph.push({
      '@type': 'NewsArticle',
      '@id': `${base}${route.path}#article`,
      headline: meta.headline,
      description: meta.description,
      datePublished: meta.datePublished,
      url: `${base}${route.path}`,
      image: site.ogImage ? `${base}/assets/${site.ogImage}` : undefined,
      author: site.founders.map((f) => ({ '@id': `${base}/about/#${f.id}` })),
      publisher: { '@id': orgId },
      about: { '@id': orgId },
    });
  }
  if (meta.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${base}${route.path}#faq`,
      mainEntity: meta.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return [{ '@context': 'https://schema.org', '@graph': graph }];
}

export function pageShell({ site, link, mode, route, meta, body }) {
  const robots = site.allowIndexing && site.canonicalDomain && !route.noindex ? 'index, follow' : 'noindex, nofollow';
  const canonical = site.canonicalDomain && route.key !== 'notFound' ? `${site.canonicalDomain}${route.path}` : null;
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<meta name="robots" content="${robots}">`,
    canonical ? `<link rel="canonical" href="${esc(canonical)}">` : '',
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(site.siteName)}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:locale" content="en_US">`,
    canonical ? `<meta property="og:url" content="${esc(canonical)}">` : '',
    site.canonicalDomain && (meta.ogImage || site.ogImage) ? `<meta property="og:image" content="${esc(site.canonicalDomain)}/assets/${esc(meta.ogImage || site.ogImage)}">` : '',
    site.canonicalDomain && (meta.ogImage || site.ogImage) ? `<meta property="og:image:alt" content="${esc(meta.ogAlt || site.siteName)}">` : '',
    site.canonicalDomain && (meta.ogImage || site.ogImage) ? `<meta name="twitter:card" content="summary_large_image">` : '',
    `<meta name="theme-color" content="#231f20">`,
    `<link rel="icon" href="${esc(link.asset('favicon.svg'))}" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${esc(link.asset('apple-touch-icon.png'))}">`,
    // The Home hero photo is a CSS background, so tell the browser about it early.
    route.key === 'home' ? `<link rel="preload" as="image" type="image/webp" href="${esc(link.asset('photos/cuyahoga-river.webp'))}" media="(min-width: 897px)">` : '',
    route.key === 'home' ? `<link rel="preload" as="image" type="image/webp" href="${esc(link.asset('photos/cuyahoga-river-small.webp'))}" media="(max-width: 896px)">` : '',
    // Fonts are self-hosted (src/assets/fonts), so no requests go to third-party font services.
    `<link rel="preload" href="${esc(link.asset('fonts/libre-franklin-normal-f2d133.woff2'))}" as="font" type="font/woff2" crossorigin>`,
    `<link rel="stylesheet" href="${esc(link.versioned('fonts/fonts.css'))}">`,
    `<link rel="stylesheet" href="${esc(link.versioned('site.css'))}">`,
    `<script>document.documentElement.classList.add('js')</script>`,
    ...(mode === 'site' && route.key !== 'notFound'
      ? structuredData(site, route, meta).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
      : []),
  ]
    .filter(Boolean)
    .join('\n');

  const content = `<a class="skip-link" href="#main">Skip to main content</a>
${header(site, link, route.key)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(site, link)}
<script src="${esc(link.versioned('site.js'))}" defer></script>`;

  // The artifact preview host supplies its own document skeleton for the entry page.
  if (mode === 'artifact' && route.key === 'home') return `${head}\n${content}\n`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${head}
</head>
<body${route.bodyClass ? ` class="${esc(route.bodyClass)}"` : ''}>
${content}
</body>
</html>
`;
}
