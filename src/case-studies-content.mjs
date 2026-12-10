// Case studies (/case-studies/ and /case-studies/<slug>/). Started 2026-12-06 at Matt's direction, for search and
// AI answers, which favor named, specific, provable work. Facts only from Matt (2026-12-06):
// - Private Physicians Alliance: named with permission. 2026 Annual Meeting, St. Petersburg, Florida (The Vinoy),
//   November 7, 2026; about 250 practices, with their physicians and office operators, attended; we were brought in to
//   bring business, entrepreneurial, and leadership education to a conference largely focused on medicine. 90-minute
//   general session led by Matt LaFleur and Greg Snyder (session details also on /speaking/).
// - Rush Enterprises: named with permission. A Fortune 500 company. Two high-level teams, at company headquarters in
//   Texas, July 2025. Listed as a Maple Creek Advisors and No Alumni collaboration (No Alumni did the work; same people).
//   The teams told us it was the best training workshop they had ever had (reported by Matt; not a quote).
// - Aruba leadership retreat (Matt, 2026-12-09/10): happened December 2026; client unnamed, described as a growth-stage,
//   world-class concierge medical care company; two days on site, more than 12 hours; Working Genius day one, core values
//   day two; took home their six types, greater team alignment, and a first draft of core values. Photos to come.
// Next: Third Rock MD (December 14, 2026).

export const caseStudySlugs = ['aruba-leadership-retreat', 'private-physicians-alliance', 'rush-enterprises'];

export default function caseStudiesContent(site) {
  const name = site.siteName;
  const credit = 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.';
  return {
    caseStudies: {
      title: `Case Studies: Working Genius and Leadership Work | ${name}`,
      description: 'Working Genius keynotes and team workshops from Maple Creek Advisors, including the Private Physicians Alliance, Rush Enterprises, and a leadership retreat in Aruba.',
      eyebrow: 'Case studies',
      headline: 'Our work, in the room.',
      lead: 'From a Fortune 500 headquarters to a national physician conference to a leadership retreat in Aruba, here is who we worked with, what they needed, and what we did.',
      // Figures confirmed by Matt (2026-12-06): about 250 practices at the PPA meeting; Rush Enterprises is Fortune 500;
      // survey results from the two most recent events.
      stats: [
        { value: 'About 250', label: 'practices in the room at one keynote' },
        { value: 'Fortune 500', label: 'client headquarters workshop' },
        { value: '4.9 / 5', label: 'average usefulness rating, recent events' },
        { value: '100%', label: 'rated their session a 4 or 5' },
      ],
      statsNote: 'Ratings from anonymous post-session surveys at our two most recent events.',
      quote: { text: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.', source: 'A recent keynote attendee, anonymous post-session survey' },
      nextHeading: 'Next up',
      nextIntro: 'More stories are on the way, with the data behind them: survey results, changes teams made to roles and meetings, and what happened next.',
      next: [
        { when: 'December 2026', name: 'A physician practice team session', line: 'Working Genius for a practice team, from the owner to the front desk.' },
      ],
      nextNote: 'Want your team to be the next story?',
    },

    'cs-aruba-leadership-retreat': {
      label: 'Leadership retreat in Aruba',
      cardLine: 'Two days on site with the leadership team of a growth-stage, world-class concierge medical care company: Working Genius, then their core values.',
      cardFacts: ['December 2026', 'Aruba', 'More than 12 hours'],
      title: `Case Study: Leadership Team Retreat in Aruba | ${name}`,
      description: 'A two-day leadership offsite in Aruba for a concierge medical care company: The 6 Types of Working Genius, then a first draft of core values.',
      eyebrow: 'Case study · Leadership retreat',
      headline: 'A leadership team retreat in Aruba',
      lead: 'Two days on site with the leadership team of a growth-stage, world-class concierge medical care company.',
      answer: 'In December 2026, Maple Creek Advisors spent two days on site, more than 12 hours together, at a leadership team retreat in Aruba for a growth-stage, world-class concierge medical care company. Day one was The 6 Types of Working Genius. Day two was setting core values together. The leaders left knowing their six types of Working Genius, more aligned as a team, and with a first draft of the core values for their company.',
      dated: true,
      reviewedBy: ['matt'],
      glance: [
        ['Client', 'A growth-stage, world-class concierge medical care company'],
        ['Where', 'On site at a leadership retreat in Aruba'],
        ['When', 'December 2026'],
        ['Audience', 'The leadership team'],
        ['Format', 'Two days, more than 12 hours together'],
        ['Focus', 'The 6 Types of Working Genius, then core values'],
      ],
      sections: [
        { heading: 'Day one: Working Genius', paras: ['Every leader took the Working Genius assessment before the retreat. On site, we read the team map together: who is energized by which kind of work, where work stalls between ideas, decisions, and follow-through, and who should own what.'] },
        { heading: 'Day two: core values', paras: ['With a shared language for how each leader works best, the team turned to what the company stands for. Together they separated the values they live from the ones they aspire to and tied each value to behavior people can see.'] },
        { heading: 'What they took home', paras: ['Each leader’s six types of Working Genius, greater alignment as a leadership team, and a first draft of the core values for their growth-stage company.'] },
      ],
      related: [
        { key: 'coreValues', text: 'Core values, mission, and vision' },
        { key: 'wgs-leadership-retreats', text: 'Working Genius for leadership retreats' },
        { key: 'workingGenius', text: 'Working Genius workshops, keynotes, and coaching' },
      ],
      credit,
    },

    'cs-private-physicians-alliance': {
      label: 'Private Physicians Alliance',
      cardLine: 'A 90-minute Working Genius general session for about 250 practices at the 2026 Annual Meeting.',
      cardFacts: ['November 2026', 'St. Petersburg, Florida', 'About 250 practices'],
      title: `Case Study: Private Physicians Alliance Keynote | ${name}`,
      description: 'A Working Genius general session for about 250 practices at the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida.',
      eyebrow: 'Case study · Keynote',
      headline: 'Private Physicians Alliance 2026 Annual Meeting',
      lead: 'Business, entrepreneurial, and leadership education for physician-owners and their teams, at a conference largely focused on medicine.',
      answer: 'At the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida, Matt LaFleur and Greg Snyder of Maple Creek Advisors led a 90-minute general session on The 6 Types of Working Genius for about 250 practices, attended by their physicians and office operators.',
      dated: true,
      reviewedBy: ['matt'],
      glance: [
        ['Client', 'Private Physicians Alliance'],
        ['Event', '2026 Annual Meeting, The Vinoy, St. Petersburg, Florida'],
        ['Date', 'November 7, 2026'],
        ['Audience', 'About 250 practices: physicians and office operators'],
        ['Format', '90-minute general session'],
        ['Led by', 'Matt LaFleur and Greg Snyder'],
      ],
      sections: [
        { heading: 'The need', paras: ['The Private Physicians Alliance annual meeting is largely focused on medicine. The alliance brought us in to add business, entrepreneurial, and leadership education for the physician-owners and practice leaders who run concierge, direct primary care, and hybrid practices.'] },
        { heading: 'What we did', paras: ['We led a 90-minute general session, Unlocking Team Performance Through the Six Types of Working Genius. It showed physicians and office operators how to put each person in the practice on the work that gives them energy, and how to find where work stalls in a practice team.'] },
        { heading: 'Why it matters for practices', paras: ['In a membership practice, the physician-owner is often the bottleneck for decisions others could make. Working Genius gives the whole team a shared language for who should own what, so work moves without waiting on the physician.'] },
      ],
      related: [
        { key: 'wgs-physician-practices', text: 'Working Genius for physician practices' },
        { key: 'wgs-keynote-speaker', text: 'Working Genius keynotes' },
        { key: 'physicianPractices', text: 'Business coaching for physician practice owners' },
      ],
      credit,
    },

    'cs-rush-enterprises': {
      label: 'Rush Enterprises',
      cardLine: 'A Working Genius workshop for two high-level teams at the headquarters of a Fortune 500 company.',
      cardFacts: ['July 2025', 'Texas headquarters', 'With No Alumni'],
      title: `Case Study: Working Genius Workshop for Rush Enterprises | ${name}`,
      description: 'A Working Genius team workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company, by Maple Creek Advisors and No Alumni.',
      eyebrow: 'Case study · Team workshop',
      headline: 'Rush Enterprises',
      lead: 'A Working Genius workshop for two high-level teams at the headquarters of a Fortune 500 company.',
      answer: 'In July 2025, Maple Creek Advisors and No Alumni led a Working Genius workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company. The teams told us it was the best training workshop they had ever had.',
      dated: true,
      reviewedBy: ['matt'],
      glance: [
        ['Client', 'Rush Enterprises, a Fortune 500 company'],
        ['Where', 'Company headquarters, Texas'],
        ['When', 'July 2025'],
        ['Audience', 'Two high-level teams'],
        ['Format', 'On-site Working Genius team workshop'],
        ['Delivered by', 'Maple Creek Advisors and No Alumni, together'],
      ],
      sections: [
        { heading: 'What we did', paras: ['We brought The 6 Types of Working Genius to two of the company’s high-level teams at its headquarters. Each team saw its own mix of geniuses, where work stalls between ideas, decisions, and follow-through, and how to put each leader on the work that gives them energy.'] },
        { heading: 'What they told us', paras: ['The teams told us it was the best training workshop they had ever had.'] },
        { heading: 'A joint engagement', paras: ['This work was delivered with No Alumni, our partner firm. The same people lead Working Genius work for both companies.'], link: { href: 'https://www.noalumni.com/', text: 'Visit No Alumni' } },
      ],
      related: [
        { key: 'wgs-team-workshop', text: 'Working Genius team workshops' },
        { key: 'workingGenius', text: 'Working Genius workshops, keynotes, and coaching' },
        { key: 'wgs-leadership-retreats', text: 'Working Genius for leadership retreats' },
        { key: 'noAlumni', text: 'Maple Creek Advisors and No Alumni' },
      ],
      credit,
    },
  };
}
