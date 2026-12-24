// Maple Creek Advisors 2027 trifold: every word in one place.
// Edit here, then run `npm run all` in brochure/ to rebuild the PDFs and re-run the checks.
// House rules: no em or en dashes, no prices or discounts, no invented results, quotes, credentials or dates.
// Offerings follow Josh's 2026-12-23 voice memo, minus pricing, incentives and BUILD membership perks (Matt).

export const contact = {
  site: 'maplecreekadvisors.com',
  siteUrl: 'https://maplecreekadvisors.com/',
  email: 'hello@maplecreekadvisors.com',
  // The QR code opens Matt's 20-minute intro call (Matt, 2026-12-24). Same link as the website's main button.
  bookingUrl: 'https://cal.com/mattlafleur/20-minute-intro-call-with-maple-creek-advisors',
  bookingLabel: 'Scan to book a 20-minute intro call',
  offices: ['Cuyahoga Falls', 'Elyria', 'Lakewood'],
};

export const meta = {
  title: 'Maple Creek Advisors: Who We Are and What We Offer (2027 Edition)',
  subject: 'Trifold brochure for owners and operators of growing companies',
  edition: '2027 edition',
};

// Outside of the sheet, left to right: fold-in flap, back panel, front cover.
export const outside = {
  flap: {
    eyebrow: 'Who we are',
    headline: 'Maple Creek Coaching is now Maple Creek Advisors.',
    body: [
      'Josh Muller built and sold a company of his own, then spent the years since coaching owners and leadership teams. That coaching continues.',
      'What’s new is a fuller team. You can bring the people who do the work into the conversation, and get help putting decisions into practice: in your team, your systems and your numbers.',
    ],
    principlesHeading: 'How we work',
    principles: [
      ['One relationship', 'You work with the advisor who fits the question. Others join when the work calls for it.'],
      ['Practice, not theory', 'We aim for next steps with a person responsible and a date, not just good ideas.'],
    ],
  },
  back: {
    // BUILD blurb drawn from buildowners.com (2026-12-24). Keep it evergreen: no room dates, venues or prices.
    build: {
      url: 'https://buildowners.com/',
      urlLabel: 'buildowners.com',
      letters: [['B', 'Business'], ['U', 'United'], ['I', 'In'], ['L', 'Leadership'], ['D', 'Development']],
      tagline: 'Nobody builds it alone.',
      body: 'Breakfasts, lunches, workshops and happy hours across Northeast Ohio where owners help owners. No pitches: one real question, advice from people who have been there, and introductions within a day.',
      note: 'Founded by Josh. Free to start, and separate from our advisory work.',
    },
    close: 'What decision would you like to make in the next 90 days?',
    closeSub: 'Bring it to a 20-minute conversation. No preparation needed.',
    proposalHeading: 'How an engagement is set up',
    proposal: 'A written proposal spells out the participating leaders, the meeting plan, the annual retreat, fees and any optional services, before anything starts.',
  },
  cover: {
    headline: 'What still lands on your desk?',
    sub: 'Coaching, financial guidance and practical systems for business owners and their teams.',
    areas: ['Advisory coaching', 'Team development', 'Operations and AI', 'Financial clarity'],
  },
};

// Inside of the sheet, left to right.
export const inside = {
  team: {
    eyebrow: 'Your advisors',
    headline: 'Three people, three kinds of help.',
    foot: 'Not sure where to start? Bring us the problem that keeps landing on your desk, and we’ll point you to the right advisor.',
    people: [
      { id: 'josh', name: 'Josh Muller', role: 'Visionary, Facilitator, Speaker, and Coach', photo: 'josh', leads: 'Vision, mission, team alignment and advisory coaching.', question: 'What should only you be doing?' },
      { id: 'greg', name: 'Greg Snyder', role: 'Chief Culture and Team-Building Engineer', photo: 'greg', leads: 'Team development, role definition and Working Genius. Greg is a Certified Working Genius Facilitator.', question: 'Is the right person doing the right work?' },
      { id: 'matt', name: 'Matt LaFleur', role: 'Integrator-in-Chief', photo: 'matt', leads: 'Operations, systems, practical AI training and financial education. An experienced CFO and leader.', question: 'What do the numbers say, and what system keeps the work moving?' },
    ],
  },
  membership: {
    eyebrow: 'Ongoing advisory membership',
    headline: 'The work we do together, all year.',
    items: [
      ['Advisory coaching', 'Recurring conversations with Josh on the decisions in front of you, plus annual planning and 90-day priorities.'],
      ['An operating system', 'Clear roles, repeatable processes and a steady meeting routine, built with Matt to fit how your company runs.'],
      ['A one-page dashboard you own', 'A web page your company controls that shows your measures, priorities, people and progress in one place. It grows with you.'],
      ['Working Genius, put to work', 'Greg helps your team see the work that gives each person energy, then we apply it in coaching, roles and handoffs.'],
      ['Practical AI training', 'Your team learns to use AI on real, repeatable tasks, with a person reviewing every result.'],
    ],
    trademark: 'Working Genius is a model created by Patrick Lencioni and The Table Group.',
  },
  addons: {
    eyebrow: 'Add when you need it',
    headline: 'Scoped separately, on your schedule.',
    items: [
      ['Financial coaching', 'Twice a year or quarterly, Matt walks you through your P&L and a forward forecast, and teaches your team to read them. Coaching, not tax, bookkeeping, audit or outsourced CFO work.'],
      ['Retreat to Advance', 'Time away from daily work to decide what comes next. Join a facilitated cohort of owners, or bring your own leadership team for a private retreat.'],
      ['Workshops for your team', 'Facilitated Working Genius and team workshops. Extra attendees join as workshop participants, separate from your ongoing advisory group.'],
    ],
    beyondHeading: 'Beyond the engagement',
    beyond: [
      ['In development', 'An events calendar, a training video library and a curated business book library. We’ll share each one when it’s ready.'],
      ['Specialist introductions', 'For marketing, sales training or fractional HR, we can introduce you to outside specialists by request. They are independent and not included in our fees.'],
    ],
  },
};
