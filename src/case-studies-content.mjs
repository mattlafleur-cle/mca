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
//   day two; took home their six types, greater team alignment, and a first draft of core values. Photos supplied by Matt
//   2026-12-18 (three used, metadata stripped; one with a branded screen and one close-up left out).
// - Greater Akron Chamber workshop (Matt, 2026-12-18): December 15, 2026, Cuyahoga Falls (The Business Commons of
//   Cuyahoga Falls, a co-working space owned and operated by the Greater Akron Chamber); a public Working Genius workshop
//   co-hosted by No Alumni and Maple Creek Advisors for interested Greater Akron Chamber members; morning format and
//   facilitators as published on the workshop page. No survey data. Liz W. quoted with written permission, generic title.
//   Photos to come.
// - Concierge medicine team workshop (Matt, 2026-12-18): client unnamed at Matt's direction, described as a premier
//   concierge medicine company serving clients, partners, family offices, and more around the world (not the Aruba
//   client). December 14, 2026; live online, about two hours; 12 people; led by Greg Snyder, Matt LaFleur, and Josh
//   Muller with No Alumni; their leader heard our PPA session. Two participant quotes approved by Matt, attributed to a
//   generic session participant. Individual results and internal team details stay private.

export const caseStudySlugs = ['greater-akron-chamber-workshop', 'concierge-medicine-team-workshop', 'aruba-leadership-retreat', 'private-physicians-alliance', 'rush-enterprises'];

export default function caseStudiesContent(site) {
  const name = site.siteName;
  const credit = 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.';
  return {
    caseStudies: {
      title: `Case Studies: Working Genius and Leadership Work | ${name}`,
      description: 'Working Genius keynotes and team workshops from Maple Creek Advisors, including the Private Physicians Alliance, Rush Enterprises, a leadership retreat in Aruba, and a workshop for Greater Akron Chamber members.',
      eyebrow: 'Case studies',
      headline: 'Our work, in the room.',
      lead: 'From a Fortune 500 headquarters to a national physician conference to a leadership retreat in Aruba, here’s who we worked with, what they needed, and what we did.',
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

    'cs-greater-akron-chamber-workshop': {
      label: 'Working Genius workshop for Greater Akron Chamber members',
      cardLine: 'A public Working Genius morning in Cuyahoga Falls for owners and leaders from the Greater Akron Chamber, co-hosted with No Alumni.',
      cardFacts: ['December 2026', 'Cuyahoga Falls, Ohio', 'With No Alumni'],
      title: `Case Study: Working Genius Workshop for Greater Akron Chamber Members | ${name}`,
      description: 'A public Working Genius workshop in Cuyahoga Falls, Ohio, for interested Greater Akron Chamber members, co-hosted by No Alumni and Maple Creek Advisors on December 15, 2026.',
      eyebrow: 'Case study · Public workshop',
      headline: 'A Working Genius workshop for Greater Akron Chamber members',
      lead: 'A hands-on morning in Cuyahoga Falls for small business owners and leaders, co-hosted by No Alumni and Maple Creek Advisors.',
      answer: 'On December 15, 2026, No Alumni and Maple Creek Advisors co-hosted a public workshop on The 6 Types of Working Genius in Cuyahoga Falls, Ohio, for interested members of the Greater Akron Chamber. Each attendee received the Working Genius assessment and a personal report, learned the six types of work, and worked through how to put their own people on the work that gives them energy.',
      dated: true,
      reviewedBy: ['matt'],
      glance: [
        ['Hosts', 'No Alumni and Maple Creek Advisors'],
        ['Audience', 'Interested members of the Greater Akron Chamber: small business owners and leaders'],
        ['Where', 'The Business Commons of Cuyahoga Falls, Ohio'],
        ['When', 'December 15, 2026, 9:00 AM to noon'],
        ['Format', 'Public, in-person morning workshop'],
        ['Included', 'Each attendee’s Working Genius assessment and personal report'],
      ],
      sections: [
        { heading: 'The morning', paras: ['Each attendee’s Working Genius assessment and personal report were included. After coffee and a light breakfast, the workshop opened with why fit matters and what it costs a business when it’s missing, then moved into the six types of work, hands on, and closed with what each person’s results mean and how to apply them with their own team.'] },
        { heading: 'What one attendee took away', paras: ['Liz W., a consultant, wrote about the workshop afterward and gave us permission to share her words.'], quotes: [{ text: 'It shifts the conversation from who people are to how people naturally contribute.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' }, { text: 'What impressed me most was its practical application to leadership, organizational development, workforce planning, and recruitment.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' }] },
        { heading: 'A joint workshop', paras: ['This workshop was co-hosted with No Alumni, our partner firm. The same people lead Working Genius work for both companies.'], link: { href: 'https://www.noalumni.com/', text: 'Visit No Alumni' } },
      ],
      related: [
        { key: 'workingGenius', text: 'Working Genius workshops, keynotes, and coaching' },
        { key: 'wgs-team-workshop', text: 'Working Genius team workshops' },
        { key: 'noAlumni', text: 'Maple Creek Advisors and No Alumni' },
      ],
      credit,
    },

    'cs-concierge-medicine-team-workshop': {
      label: 'Team workshop for a concierge medicine company',
      cardLine: 'A live online Working Genius workshop for the 12-person team of a premier concierge medicine company, after its leader heard our Private Physicians Alliance session.',
      cardFacts: ['December 2026', 'Live online', '12 people'],
      title: `Case Study: Working Genius Team Workshop for a Concierge Medicine Company | ${name}`,
      description: 'A live online Working Genius team workshop for a premier concierge medicine company serving clients and family offices around the world, led by Maple Creek Advisors and No Alumni.',
      eyebrow: 'Case study · Team workshop',
      headline: 'A team workshop for a concierge medicine company',
      lead: 'A Working Genius workshop, live online, for a team that supports its clients around the clock.',
      answer: 'On December 14, 2026, Greg Snyder, Matt LaFleur, and Josh Muller led a two-hour, live online Working Genius workshop for the 12-person team of a premier concierge medicine company that serves clients, partners, family offices, and more around the world. Every team member took the assessment beforehand. Together they learned the six types of work, heard each person’s genius pairing, and worked through their team map to see where the team has strength to spare and where work is more likely to stall.',
      dated: true,
      reviewedBy: ['matt'],
      glance: [
        ['Client', 'A premier concierge medicine company serving clients, partners, and family offices around the world'],
        ['When', 'December 14, 2026'],
        ['Format', 'Live online team workshop, about two hours'],
        ['Audience', 'The company’s team, 12 people'],
        ['Led by', 'Greg Snyder, Matt LaFleur, and Josh Muller'],
        ['Delivered by', 'Maple Creek Advisors and No Alumni, together'],
      ],
      sections: [
        { heading: 'How it started', paras: ['The company’s leader heard our Working Genius general session at the Private Physicians Alliance 2026 Annual Meeting and asked us to bring the model to the whole team.'], link: { href: '/case-studies/private-physicians-alliance/', text: 'Read the Private Physicians Alliance case study' } },
        { heading: 'The need', paras: ['The team supports clients around the clock, with competing priorities that can change in minutes. Hiring for fit is hard when a role is unlike anything a candidate has done before. The team wanted a shared language for how each person contributes, and a clearer view of who should carry which part of the work.'] },
        { heading: 'What we did', paras: ['We walked through the six types of work and the three phases of work, then revealed each person’s genius pairing to the group and asked colleagues whether it fit. We talked through how strengths can come across to others, and how each person’s top competency shapes the way their work shows up. We closed with the team map: where the team’s geniuses and frustrations sit across ideation, activation, and implementation.'] },
        { heading: 'What they took home', paras: ['Each person’s results, the team’s maps, and a lens for matching people to roles and responsibilities. The team plans to bring the maps into its role and responsibility planning in the new year, and we’re preparing updated maps to support it.'], quotes: [
          { text: 'Their approach to understanding how we each contribute, how we complement one another, and how we can work more effectively together really resonated with me.', source: 'A session participant, live online team workshop, December 2026' },
          { text: 'Feeling like they have permission is a very liberating thing, and it gives people permission to be energized rather than depleted from the work that they do.', source: 'A session participant, live online team workshop, December 2026' },
        ] },
        { heading: 'A joint engagement', paras: ['This workshop was delivered with No Alumni, our partner firm. The same people lead Working Genius work for both companies.'], link: { href: 'https://www.noalumni.com/', text: 'Visit No Alumni' } },
      ],
      related: [
        { key: 'wgs-team-workshop', text: 'Working Genius team workshops' },
        { key: 'wgs-virtual-workshops', text: 'Virtual Working Genius workshops' },
        { key: 'wgs-physician-practices', text: 'Working Genius for physician practices' },
      ],
      credit,
    },

    'cs-aruba-leadership-retreat': {
      label: 'Leadership retreat in Aruba',
      cardLine: 'Two days on site with the leadership team of a growth-stage, world-class concierge medical care company: Working Genius, then their core values.',
      cardFacts: ['December 2026', 'Aruba', 'More than 12 hours'],
      cardPhoto: { src: 'photos/aruba-retreat-1.jpg', width: 640, height: 480, alt: 'A Maple Creek Advisors facilitator speaks to the leadership team in a bright retreat villa in Aruba.' },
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
      photos: [
        { src: 'photos/aruba-retreat-1.jpg', width: 640, height: 480, alt: 'A Maple Creek Advisors facilitator speaks to the leadership team, gathered on sofas and stools in a bright retreat villa in Aruba.' },
        { src: 'photos/aruba-retreat-2.jpg', width: 640, height: 480, alt: 'The facilitator stands beside a large screen showing a hamster wheel slide as the leadership team listens.' },
        { src: 'photos/aruba-retreat-3.jpg', width: 640, height: 480, alt: 'The leadership team settled in on white sofas and at a high table during the retreat session.' },
      ],
      sections: [
        { heading: 'Day one: Working Genius', paras: ['Every leader took the Working Genius assessment before the retreat. On site, we read the team map together: who’s energized by which kind of work, where work stalls between ideas, decisions, and follow-through, and who should own what.'] },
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
