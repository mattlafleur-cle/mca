// Copy for the unlisted proposal page at /gac-leaders-working-genius/ (hidden, noindex; share the link directly).
// A Working Genius session for the Greater Akron Chamber leadership team and/or board at its January 2027
// leadership retreat. v1 published 2026-12-18; v2 (bolder hero, about 40% less copy) same day. Date, location,
// length, headcount, audience, and investment are not yet confirmed. Branded for Maple Creek Advisors only.
// House rules apply: no prices (until Matt approves one for this page), no promised outcomes, survey figures
// only as Matt confirmed them (2026-12-06).

export default function gacLeadersContent(site) {
  const name = site.siteName;
  const liz = 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, December 2026';
  return {
    title: `Working Genius for Greater Akron Chamber Leaders | ${name}`,
    description:
      'A proposed Working Genius session from Maple Creek Advisors for the Greater Akron Chamber leadership retreat, January 2027.',
    eyebrow: 'A proposal from Maple Creek Advisors',
    headlineTop: 'Working Genius',
    headlineBottom: 'for Greater Akron Chamber leaders',
    lead: 'A session for your leadership team and board at the January 2027 leadership retreat.',
    chips: ['Leadership team', 'Board', 'Leadership retreat'],
    facts: [
      { label: 'When', value: 'January 2027', note: 'Date to be confirmed' },
      { label: 'Format', value: 'In person', note: 'Fit to your retreat' },
      { label: 'Who', value: 'Team and board', note: 'Headcount to be confirmed' },
      { label: 'Where', value: 'Your venue', note: 'To be confirmed' },
    ],

    whyUsEyebrow: 'Why the Chamber matters to us',
    whyUsHeading: 'This is our community, too.',
    whyUs: 'Greater Akron is not a market we visit. It is a community we are part of. Greg and Josh especially are woven into this community, and many of the people who make it run are people they know well.',
    roots: [
      { name: 'Deep local roots', body: 'Greg and Josh know many, many people across Greater Akron, built over years of business, leadership, and friendship here.' },
      { name: 'Chamber members and sponsors', body: 'Greg and Josh have been members and sponsors of the Greater Akron Chamber itself. We have a stake in its success.' },
      { name: 'A habit of giving back', body: 'Our team has spent years helping other owners, leaders, and organizations here grow and succeed.' },
      { name: 'Already in the room', body: 'On December 15, we led a Working Genius workshop in Cuyahoga Falls for Chamber members. Our Cuyahoga Falls office keeps us close.' },
    ],
    whyUsClose: 'Helping the people who lead the Chamber is personal for us. When your leaders thrive, the whole community feels it.',
    whyUsQuote: { text: 'It shifts the conversation from who people are to how people naturally contribute.', source: liz },

    whyWgEyebrow: 'Why Working Genius',
    whyWgHeading: 'A shared language for who does what best.',
    whyWgIntro: 'Six kinds of work move every initiative from idea to done. Each person gets energy from two of them and is worn down by two others.',
    benefits: [
      { name: 'A stronger leadership team', body: 'Divide the work by how each leader works best.' },
      { name: 'Board and staff, in sync', body: 'See what the board does best, what staff does best, and where to lean on each other.' },
      { name: 'Better follow-through', body: 'Spot where initiatives stall, and who can move them.' },
      { name: 'Less friction and burnout', body: 'Turn personal judgments into a useful conversation.' },
      { name: 'Smarter hiring and recruiting', body: 'Fill the gaps when you hire staff or recruit board and committee leaders.' },
      { name: 'Value for members', body: 'A practical framework your leaders can share with member businesses.' },
    ],

    agendaEyebrow: 'The session',
    agendaHeading: 'A proposed agenda.',
    agenda: [
      { when: 'Before', name: 'Planning and assessments', body: 'A planning call to set the focus. Everyone takes the assessment and gets a personal report.' },
      { when: 'Part 1', name: 'The six types, and you', body: 'The model, your results, and the work that energizes or drains you.' },
      { when: 'Part 2', name: 'Your team map', body: 'Where coverage is strong, where work stalls, and how the team and board cover the gaps.' },
      { when: 'Part 3', name: 'Put it to work', body: 'Real Chamber situations: programs, events, committees, and handoffs. Leave with commitments.' },
      { when: 'After', name: 'Recap and resources', body: 'A written recap and tools your leaders keep using.' },
    ],
    agendaNote: 'A starting point. We fit the length and emphasis to your retreat.',

    investEyebrow: 'Investment',
    investHeading: 'Set together on a short planning call.',
    investBody: 'Once we confirm audience, headcount, and length. Includes the planning call, assessments and reports, the session, materials, and a written recap.',

    proofEyebrow: 'Straight from the room',
    proofHeading: 'What participants told us.',
    stats: [
      { value: 'Nearly 90%', label: 'rated their session 5 out of 5 for usefulness' },
      { value: '4.9 / 5', label: 'average usefulness rating' },
      { value: '100%', label: 'rated it a 4 or 5' },
    ],
    statsNote: 'Anonymous post-session surveys, two of our November 2026 events.',
    quote: { text: 'What impressed me most was its practical application to leadership, organizational development, workforce planning, and recruitment.', source: liz },
    caseStudiesLink: 'See our case studies',

    nextEyebrow: 'Where it can go next',
    next: ['The full Chamber staff', 'Committees and volunteer leaders', 'Workshops for member businesses'],

    teamHeading: 'Who you will work with',
    teamNotes: {
      greg: 'Certified Working Genius Facilitator. Leads our Working Genius keynotes, workshops, and retreats.',
      matt: 'Experienced CFO and leader, extensively trained in Working Genius.',
      josh: 'Built and sold a construction company, then turned to coaching owners and leadership teams.',
    },

    closingHeading: 'Let’s plan your session.',
    closingBody: 'A short call to confirm goals, audience, length, and the retreat details.',
    emailLabel: 'Email us',
    emailSubject: 'Greater Akron Chamber leadership retreat: Working Genius',
    trademark: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.',
  };
}
