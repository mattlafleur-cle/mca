// Site configuration: every fact that the founders still need to confirm lives here.
// Change a value once and rebuild; the pages read from this file.
// Items marked "LAUNCH GATE" are listed in LAUNCH_CHECKLIST.md and need founder signoff.

export default {
  // Displayed business name, chosen by Matt on 2026-09-29 to match the domain.
  // LAUNCH GATE: confirm the legal or registered trade name matches before launch.
  siteName: 'Maple Creek Advisors',

  // Short line used in the footer and default meta description.
  tagline: 'Coaching, financial clarity, and practical operating guidance for owner-led businesses.',

  // Disclosure shown in every page footer. Added 2026-09-29 at Matt's direction so the individual CPA
  // license in his bio is not read as the practice holding itself out as a CPA firm (Ohio R.C. 4701.14).
  // Footer disclosure removed 2026-11-28 at Matt's direction (option A). The "Are you a CPA firm?" answers on the
  // Services, service, church, carts, and announcement pages still state it. Set footerNote again to restore the line.
  footerNote: '',

  // Domain the site is served from (no trailing slash). Set 2026-09-29 at Matt's direction so the
  // founders can review the live site on the real domain. Hosting: GitHub Pages (see README).
  // Set to null to drop canonical tags and absolute Open Graph URLs.
  canonicalDomain: 'https://maplecreekadvisors.com',

  // LAUNCH GATE: search indexing. Keep false while the founders are still reviewing. Set true only
  // after launch signoff (it requires canonicalDomain). While false, every page carries noindex.
  // robots.txt still allows crawling so search engines can see that noindex and drop the pages;
  // blocking crawling would hide the noindex and can leave bare URLs in results.
  allowIndexing: true, // Turned on 2026-10-02 at Matt's direction.

  // IndexNow key (added 2026-11-10). Public by design: the build publishes it as /<key>.txt so search engines
  // can confirm that change notifications come from this site. After each deploy, the workflow sends the pages
  // that changed to IndexNow (Bing, Yandex, Seznam, Naver). Set to null to stop notifying.
  indexNowKey: 'aa77ea28c4f7714012eb373dcc3418b1',

  // Link preview image in src/assets/. Regenerate with `npm run og-image` after a name change.
  ogImage: 'og-image.png',

  // LAUNCH GATE: third-party analytics. Keep null until approved. No tracking script is included
  // anywhere in this build, and this setting is not wired to any provider yet (see README).
  analytics: null,

  // Location language shown in the footer and About page. No street address or phone is published.
  location: {
    region: 'Northeast Ohio',
    serviceLine: 'Based in Northeast Ohio, with offices in Cuyahoga Falls, Elyria, and Lakewood. Serving clients across the country and around the world, in person and remotely.',
    // The town list stays in structured data (areaServed) and llms.txt; Matt asked to drop it from the visible footer (2026-11-28).
    showAreasInFooter: false,
    // Office towns (confirmed by Matt, 2026-10-02; Lakewood added 2026-11-28). Street addresses and phone are not published.
    offices: ['Cuyahoga Falls', 'Elyria', 'Lakewood'],
    // Towns named on the site and in structured data. Add towns as the practice expands.
    areasServed: [
      'Akron', 'Cuyahoga Falls', 'Cleveland', 'Elyria', 'Lakewood', 'Rocky River', 'Westlake', 'Bay Village',
      'North Olmsted', 'Fairview Park', 'Strongsville', 'Avon', 'Avon Lake', 'North Ridgeville', 'Lorain',
      'Stow', 'Hudson', 'Fairlawn', 'Green', 'Kent', 'Medina', 'Independence', 'Brecksville', 'Twinsburg', 'Canton',
    ],
  },
  // Public profiles used to connect the founders to the business in search results.
  profiles: {
    josh: 'https://www.linkedin.com/in/joshmuller/',
    matt: 'https://www.linkedin.com/in/mattlafleurcleveland/',
  },

  // LAUNCH GATE: contact channel. No shared inbox or tested form exists yet, so the site uses a
  // plain email action addressed to both founders' existing (legacy) addresses as a temporary fallback.
  // Replace with the new shared address once it exists and has been tested.
  contact: {
    recipients: ['hello@maplecreekadvisors.com'],
    emailSubject: 'Starting a conversation',
    // Leave null unless a response time is confirmed. Nothing is shown while null.
    responseTime: null,
  },

  // Scheduling page for intro conversations (Matt's Fantastical Openings link, set 2026-09-29).
  // While set, every primary button goes here. Set to null to send buttons to the Contact page instead.
  // Client onboarding form, built and stored in Close CRM. Shown on the unlisted /onboarding/ page.
  onboardingForm: {
    id: 'form_034fJ4emUWp6r3M41yNoqm',
    shareUrl: 'https://forms.close.com/034fJ4emUWp6r3M41yNoqm',
    script: 'https://webforms.closeiocdn.com/webforms.js',
  },
  // Matt's Cal.com intro call (switched from Fantastical Openings on 2026-11-30).
  bookingUrl: 'https://cal.com/mattlafleur/20-minute-intro-call-with-maple-creek-advisors',
  // Must match the meeting length configured in Cal.com.
  bookingLength: '20-minute',

  // BUILD: peer community plus method, led by Josh and Matt. The page links out only to the destination below.
  // BUILD's own website, set 2026-10-02 at Matt's direction (verified live that day). Every external BUILD link uses this.
  // LAUNCH GATE: Josh should confirm this is the destination he wants to use.
  // Set showPage to false to drop the standalone page; About keeps a short BUILD section either way.
  build: {
    showPage: true,
    url: 'https://buildowners.com/',
    // Retreat to Advance details live in the BUILD ecosystem section of buildowners.com (2026-10-30).
    retreatUrl: 'https://buildowners.com/#retreat-to-advance',
    urlLabel: 'Visit the BUILD website',
    // Formats from buildowners.com and places from the BUILD plan Matt shared, both 2026-10-02.
    // 2027 rooms added 2026-11-25 to match buildowners.com: breakfasts in Avon or Westlake and Medina, lunch in Parma.
    // Leave places empty where none is set. Update as gatherings change.
    fullName: 'Business United in Leadership Development',
    gatherings: [
      { format: 'Breakfast', detail: 'Monthly, first thing. The mastermind feel, opened up to more people.', places: 'Akron and Independence. Starting in 2027: Avon or Westlake, and Medina.' },
      { format: 'Lunch', detail: 'A midday table for owners who cannot do mornings.', places: 'Akron. Starting in 2027: Parma.' },
      { format: 'Happy hour', detail: 'Relaxed networking with other owners.', places: 'Akron and Norton / Cuyahoga Falls' },
      { format: 'Workshop', detail: 'Quarterly, built around one specific need, with a speaker and lunch.', places: '' },
      { format: 'Mastermind Club', detail: 'Five to eight owners, monthly, in depth. Members join one at a time.', places: '' },
    ],
  },

  // Team members beyond the founders. Shown on About (after the founders) and wherever a Grow page lists
  // them in `leads`. Not founders: they are left out of the founder structured data and "Josh and Matt" copy.
  // LAUNCH GATE: each person approves their own bio and photo. Greg's bio and photo were supplied by Matt
  // on 2026-11-10; Greg should confirm both.
  team: [
    {
      id: 'greg',
      email: 'greg@maplecreekadvisors.com',
      name: 'Greg Snyder',
      role: 'Chief Culture and Team-Building Engineer',
      knowsAbout: ['The 6 Types of Working Genius', 'Team building', 'Organizational culture', 'Leadership development', 'Sales and marketing', 'Entrepreneurship'],
      credentials: [{ name: 'Certified Working Genius Facilitator', recognizedBy: { name: 'The Table Group', url: 'https://www.tablegroup.com/' } }],
      affiliations: [{ name: 'No Alumni', url: 'https://www.noalumni.com/', note: 'co-founder' }],
      // Cropped 2026-11-10 to match the founders' framing; the photo's right edge was extended with a soft blur to center him.
      photo: { src: 'photos/greg-snyder.jpg', width: 480, height: 480, alt: 'Greg Snyder, smiling, outdoors in front of heavy equipment' },
      short: 'Greg is a Certified Working Genius Facilitator, culture builder, and engaging speaker with more than 30 years in entrepreneurship, sales, marketing, and leadership. He helps leaders put their people\u2019s strengths to work.',
      bio: [
        'Greg Snyder is a people magnet, culture builder, and engaging speaker who helps leaders bring out the best in their teams. With more than 30 years of experience spanning entrepreneurship, sales, marketing, and leadership, he brings practical insight and contagious energy to every room.',
        'A Certified Working Genius Facilitator, Greg makes complex team dynamics understandable and actionable, helping organizations improve communication, reduce friction, and put people\u2019s strengths to work. He is also a co-founder of No Alumni.',
      ],
    },
  ],

  // Founder details used on Home and About. LAUNCH GATE: each founder approves their own bio.
  // photo: set to { src: 'photos/josh-muller.jpg', width: 1200, height: 1500, alt: '...' }
  // once an approved portrait with publication rights is in src/assets/photos/.
  founders: [
    {
      id: 'josh',
      email: 'josh@maplecreekadvisors.com',
      name: 'Josh Muller',
      role: 'Coaching, leadership, and vision',
      // Structured data only (search and AI answers): expertise and credentials.
      knowsAbout: ['Business coaching', 'Entrepreneurial Operating System (EOS)', 'Leadership team facilitation', 'Strategic planning', 'BUILD peer groups for business owners'],
      affiliations: [{ name: 'No Alumni', url: 'https://www.noalumni.com/' }],
      credentials: [{ name: 'EOS Implementer', recognizedBy: { name: 'EOS Worldwide', url: 'https://www.eosworldwide.com/' } }],
      photo: { src: 'photos/josh-muller.jpg', width: 480, height: 480, alt: 'Josh Muller, smiling, in a dark button-up shirt' },
      short:
        'Josh built and sold a construction company before he started coaching owners and facilitating leadership teams. He knows the weight of owner decisions because he has carried it.',
      bio: [
        'Josh founded Maple Creek Coaching after building and selling a construction company of his own. That experience shapes how he works: he knows the pressure, risk, and responsibility of leading an owner-led business.',
        'Today he coaches owners, facilitates leadership team meetings and planning sessions, and created BUILD, a peer community and practical method for business owners. His work centers on honest conversations, strong relationships, and turning insight into action.',
      ],
    },
    {
      id: 'matt',
      email: 'matt@maplecreekadvisors.com',
      // Direct link to Matt's Cal.com page for the About button (2026-11-30); /book-with-matt/ stays hidden for now.
      bookingUrl: 'https://cal.com/mattlafleur',
      name: 'Matt LaFleur',
      role: 'Financial clarity, strategy, and operations',
      knowsAbout: ['Fractional CFO services', 'Financial reporting', 'Cash flow forecasting', 'Nonprofit and church finance', 'The 6 Types of Working Genius', 'Practical AI for small organizations'],
      affiliations: [{ name: 'No Alumni', url: 'https://www.noalumni.com/' }],
      credentials: [
        { name: 'Certified Public Accountant (Ohio)', category: 'license', recognizedBy: { name: 'Accountancy Board of Ohio', url: 'https://acc.ohio.gov/' } },
        { name: 'Certified Public Accountant (California)', category: 'license', recognizedBy: { name: 'California Board of Accountancy', url: 'https://www.dca.ca.gov/cba/' } },
      ],
      photo: { src: 'photos/matt-lafleur.jpg', width: 480, height: 480, alt: 'Matt LaFleur, smiling, in a navy crew-neck shirt' },
      short:
        'Matt is a CPA, an entrepreneur, and a financial and operating adviser with more than 14 years of experience. He helps owners understand their numbers and use them to make decisions.',
      bio: [
        'Matt founded Forest City CPA and works as a financial and operating adviser. He is a CPA licensed in Ohio and California, with more than 14 years of experience in accounting, financial reporting, and advisory work.',
        'He works with owners to understand their numbers, make financial information more useful, and bring structure to consequential decisions. He also facilitates BUILD alongside Josh.',
      ],
    },
  ],
};
