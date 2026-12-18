// Copy for the unlisted proposal page at /gac-leaders-working-genius/ (hidden, noindex; share the link directly).
// A Working Genius session for the Greater Akron Chamber leadership team and/or board at its January 2027
// leadership retreat. v1 placeholder drafted 2026-12-18: date, location, length, headcount, audience, and
// investment are not yet confirmed and show as "to be confirmed". Layout modeled on the No Alumni BNI
// proposal, branded for Maple Creek Advisors only. House rules apply: no prices (until Matt approves one for
// this page), no promised outcomes, survey figures only as Matt confirmed them (2026-12-06).

export default function gacLeadersContent(site) {
  const name = site.siteName;
  return {
    seed: 41,
    title: `Working Genius for Greater Akron Chamber Leaders | ${name}`,
    description:
      'A proposed Working Genius session from Maple Creek Advisors for the Greater Akron Chamber leadership retreat, January 2027.',
    eyebrow: 'A proposal from Maple Creek Advisors',
    headline: 'Working Genius for Greater Akron Chamber leaders.',
    lead:
      'A proposed session on The 6 Types of Working Genius for the Greater Akron Chamber leadership team and board, at your January 2027 leadership retreat.',
    facts: [
      { label: 'When', value: 'January 2027', note: 'Date to be confirmed' },
      { label: 'Format', value: 'In person', note: 'Length to fit your retreat' },
      { label: 'Who', value: 'Leadership team and board', note: 'Headcount to be confirmed' },
      { label: 'Where', value: 'To be confirmed', note: 'At your retreat venue' },
    ],
    status: 'Draft for discussion. Details marked to be confirmed will be set together on a planning call.',

    whyUsEyebrow: 'Why the Chamber matters to us',
    whyUsHeading: 'We have already been in the room with your members.',
    whyUs: [
      'On December 15, 2026, we led a Working Genius workshop in Cuyahoga Falls for interested Greater Akron Chamber members. Owners and leaders from across the region learned their own working geniuses and how to put them to work on their teams.',
      'Maple Creek Advisors has an office in Cuyahoga Falls, and Summit County is home ground for us. Helping the people who lead the Chamber lead well is work we want to be part of.',
    ],
    whyUsQuote: { text: 'What impressed me most was its practical application to leadership, organizational development, workforce planning, and recruitment.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' },

    whyWgEyebrow: 'Why Working Genius',
    whyWgHeading: 'A shared language for who does what best.',
    whyWgIntro:
      'A chamber leadership team and board carry a lot at once: member value, programs and events, advocacy, partnerships, and the organization’s own health. Staff and volunteer leaders bring different gifts to that work. The 6 Types of Working Genius gives everyone a simple, shared language for the kinds of work that give them energy and the kinds that wear them down.',
    benefits: [
      { name: 'A stronger leadership team', body: 'See how each leader works best, divide responsibilities with that in mind, and support one another where it matters.' },
      { name: 'A clearer board and staff partnership', body: 'Name the kinds of work the board does best and the kinds staff does best, so each can lean on the other.' },
      { name: 'Better follow-through', body: 'See why an initiative starts with energy but stalls in planning, support, or completion, and who can move it.' },
      { name: 'Less friction, less burnout', body: 'Language for differences that otherwise turn into personal judgments, and more of each person’s week on work that energizes them.' },
      { name: 'Smarter staffing and recruiting', body: 'Look for the kinds of work your team is missing when you hire staff or recruit board members and committee leaders.' },
      { name: 'Something to share with members', body: 'A practical framework your leaders can recommend to member businesses, building on the December workshop.' },
    ],
    example: {
      label: 'What it can look like',
      body: 'A new member initiative launches with real enthusiasm. A few months later, nobody consistently owns the follow-up. With Working Genius, the team can name the kinds of work involved, see where support is missing, and assign clear ownership. That is a far more useful conversation than asking everyone to try harder.',
      note: 'Working Genius works alongside skills, roles, and accountability. It does not replace them.',
    },

    agendaEyebrow: 'The session',
    agendaHeading: 'A proposed agenda.',
    agenda: [
      { when: 'Before the retreat', name: 'Planning and assessments', body: 'A planning call with your organizers to set the focus and the audience: the leadership team, the board, or both together. Each participant completes the Working Genius assessment and receives a personal report.' },
      { when: 'Part 1', name: 'The six types, and you', body: 'The Working Genius model, each leader’s results, and the work that energizes or frustrates them.' },
      { when: 'Part 2', name: 'Your team map', body: 'Reading your team map together: where coverage is strong, where work tends to stall, and how the leadership team and board can cover each other’s gaps.' },
      { when: 'Part 3', name: 'Put it to work at the Chamber', body: 'Real situations from your year ahead, such as launching programs, member engagement, events, committees, and board and staff handoffs. Leave with commitments and next steps.' },
      { when: 'After the retreat', name: 'Recap and resources', body: 'A concise written recap and resources your leaders can keep using.' },
    ],
    agendaNote: 'This agenda is a starting point. We will fit the length and emphasis to your retreat schedule and priorities.',

    investEyebrow: 'Investment and logistics',
    investHeading: 'Set together on a planning call.',
    investBody: 'We will propose the investment once we confirm the audience, headcount, and session length. Every option includes the planning call, Working Genius assessments and personal reports, the facilitated session, participant materials, and a written recap.',
    logistics: [
      { label: 'Date', value: 'January 2027, to be confirmed' },
      { label: 'Length', value: 'To be confirmed, fit to your retreat' },
      { label: 'Audience', value: 'Leadership team, board, or both, to be confirmed' },
      { label: 'Location', value: 'Your retreat venue, to be confirmed' },
      { label: 'Venue, meals, and AV', value: 'Arranged by the Chamber' },
    ],

    nextEyebrow: 'Where it can go next',
    nextHeading: 'Optional, after the retreat.',
    next: [
      { name: 'The full staff team', body: 'Extend the same language to the rest of the Chamber staff, so everyone works from one framework.' },
      { name: 'Committees and volunteer leaders', body: 'Short sessions for committee chairs and volunteer teams, so more of the Chamber’s work runs well on its own.' },
      { name: 'Members’ own businesses', body: 'Working Genius workshops for member companies, as a benefit of Chamber membership.' },
    ],
    nextNote: 'Available on request. Scoped and agreed separately before any work begins.',

    proofEyebrow: 'Straight from the room',
    proofHeading: 'What participants told us.',
    stats: [
      { value: 'Nearly 90%', label: 'rated their session 5 out of 5 for usefulness' },
      { value: '4.9 / 5', label: 'average usefulness rating' },
      { value: '100%', label: 'rated it a 4 or 5' },
    ],
    statsNote: 'From anonymous post-session surveys at two of our November 2026 events.',
    quotes: [
      { text: 'It shifts the conversation from who people are to how people naturally contribute.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' },
      { text: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.', source: 'A recent keynote attendee, anonymous post-session survey' },
    ],
    caseStudiesLink: 'See our case studies',

    teamHeading: 'Who you will work with',
    teamNotes: {
      greg: 'A Certified Working Genius Facilitator who leads our Working Genius work and facilitates our keynotes, workshops, and retreats.',
      matt: 'An experienced CFO and leader who connects the people side to the numbers, and who is extensively trained in Working Genius.',
      josh: 'Built and sold a construction company before he started coaching owners and facilitating leadership teams.',
    },

    closingHeading: 'Next step: let’s plan your session.',
    closingBody: 'A short call to confirm your goals, audience, headcount, length, and the retreat date and location.',
    emailLabel: 'Email us',
    emailSubject: 'Greater Akron Chamber leadership retreat: Working Genius',
    trademark: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.',
  };
}
