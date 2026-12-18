// Copy for /working-genius/, a page promoting The 6 Types of Working Genius.
// Loosely modeled on noalumni.com/working-genius (2026-11-10). Descriptions of the six types are in our own words.
// Working Genius is a model and trademark of The Table Group; the credit line on the page says so.
// House style: no prices, no guaranteed outcomes, no em dashes. Client names only with permission (the Private
// Physicians Alliance, confirmed by Matt 2026-12-06). National rewrite on 2026-12-06 from Matt's "web edits, batch 1":
// survey figures and quotes confirmed by Matt from his files; Texas work confirmed (a Fortune 500 company, July 2025).
// Aruba leadership retreat (December 8, 2026) confirmed by Matt 2026-12-09. Client unnamed: "concierge medical care."

export default function workingGeniusContent(site) {
  const name = site.siteName;
  const region = site.location.region;

  return {
    workingGenius: {
      title: `Working Genius Workshops, Keynotes, and Coaching | ${name}`,
      description: 'Working Genius workshops, keynotes, retreats, and coaching led by a Certified Working Genius Facilitator. In person anywhere, or live online.',
      serviceType: 'Working Genius workshops, keynotes, retreats, and coaching',
      // Structured data: served across the United States and worldwide, in person or live online.
      areaServedWide: true,
      eyebrow: 'The 6 Types of Working Genius',
      answer: 'The 6 Types of Working Genius is a productivity model from Patrick Lencioni and The Table Group. It names the six kinds of work every project needs (Wonder, Invention, Discernment, Galvanizing, Enablement, and Tenacity) and shows which two give each person energy. We lead keynotes, team workshops, leadership retreats, and one-to-one coaching debriefs, in person or live online, so teams put people on the right work.',
      credential: 'Maple Creek Advisors is Working Genius certified. Sessions are led by Greg Snyder, a Certified Working Genius Facilitator, with Matt LaFleur and Josh Muller.',
      // Dated automatically from content changes (src/page-dates.json).
      dated: true,
      reviewedBy: ['matt'],
      headline: 'Working Genius workshops, keynotes, and coaching, wherever your team is.',
      lead: 'Maple Creek Advisors brings The 6 Types of Working Genius to teams in person anywhere in the United States and internationally, or live online. Your team leaves knowing who should do what, and why.',

      whereHeading: 'Where we work',
      whereLink: { key: 'caseStudies', text: 'Read our case studies' },
      where: 'We’re based in Northeast Ohio and we come to you. Sessions happen in person across the United States and internationally, or live online in any time zone. Recent work includes a 90-minute keynote for about 250 practices at the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida; a workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company, with No Alumni; a two-day leadership team retreat in Aruba for a growth-stage, world-class concierge medical care company; team workshops in Ohio; and live virtual sessions.',
      button: 'Bring Working Genius to your team',
      typesLink: 'See the six types',

      whatHeading: 'What is Working Genius?',
      what: [
        'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. It shows that all work moves through six stages, and that each person is naturally energized by some of them and drained by others.',
        'A short assessment shows each person their two working geniuses (the work that gives them energy and joy), their two working competencies, and their two working frustrations. It isn’t a personality test. It’s about how work gets done, and where each person fits.',
      ],
      whatLink: { href: 'https://www.workinggenius.com/', text: 'Learn more from the creators at workinggenius.com' },

      typesHeading: 'The six types',
      typesIntro: 'Every project moves through three stages. Each stage needs two kinds of genius.',
      typesMore: 'Select any type to see what it looks like in an owner-led business, and what it costs when it’s missing.',
      industriesLine: 'Working Genius for',
      stages: [
        {
          name: 'Ideation',
          types: [
            { letter: 'W', name: 'Wonder', body: 'Asks the big questions and notices what could be better.' },
            { letter: 'I', name: 'Invention', body: 'Comes up with original ideas and solutions.' },
          ],
        },
        {
          name: 'Activation',
          types: [
            { letter: 'D', name: 'Discernment', body: 'Weighs ideas with instinct and good judgment.' },
            { letter: 'G', name: 'Galvanizing', body: 'Rallies people and gets them moving.' },
          ],
        },
        {
          name: 'Implementation',
          types: [
            { letter: 'E', name: 'Enablement', body: 'Answers the call and gives people the help they need.' },
            { letter: 'T', name: 'Tenacity', body: 'Pushes the work across the finish line.' },
          ],
        },
      ],

      roiHeading: 'Why it pays off',
      roiIntro: 'Payroll is one of the largest costs in most owner-led businesses. Working Genius helps you get more from it, whatever you build, sell, or serve.',
      roi: [
        { name: 'Less time lost in handoffs', body: 'Work that stalls between ideas, decisions, and follow-through costs hours every week. A team map shows where it stalls and who can move it.' },
        { name: 'More output from the same team', body: 'People are faster and do better work when more of their day goes to their geniuses, and less to their frustrations.' },
        { name: 'Fewer costly departures', body: 'Replacing a good employee means recruiting, training, and lost momentum. People who enjoy their work are more likely to stay.' },
        { name: 'Better hires and role design', body: 'Hiring for the geniuses a team is missing fills real gaps, instead of adding more of what you already have.' },
      ],
      roiNote: 'Every project, in every industry, moves through the same six stages. That’s why the model fits a construction company, a dealership, a professional practice, or a nonprofit equally well.',

      whyHeading: 'Why it works',
      why: [
        { name: 'Built around your real work', body: 'We apply the model to your team, your roles, and the projects on your desk, not a generic workshop.' },
        { name: 'Ties to your numbers', body: 'With an experienced CFO on the team, we connect the changes to the measures you already track.' },
        { name: 'Training your team can use', body: 'Working sessions end with specific changes to who does what.' },
        { name: 'Culture first, at every level', body: 'From the front line to the leadership team, everyone gets a shared language for how work gets done.' },
      ],

      offerHeading: 'What we offer',
      offers: [
        { name: 'Team workshops', body: 'A hands-on session for an intact team. Everyone takes the assessment beforehand. Together we read your team map, find where work stalls, and agree on specific changes to roles, meetings, and handoffs. In person or live online.', link: { key: 'wgs-team-workshop', text: 'Working Genius team workshops' } },
        { name: 'Keynotes and conference sessions', body: 'An interactive Working Genius keynote for associations, annual meetings, and company events, with pre-event assessments and a private results page for attendees. Fees depend on the event host, location, venue, and group size.', link: { key: 'wgs-keynote-speaker', text: 'Working Genius keynotes' } },
        { name: 'Leadership retreats and offsites', body: 'A Working Genius session built into your leadership retreat, at your venue or destination, ending with a plan your team carries home. Most recently, a leadership team retreat in Aruba. In person anywhere, or live online.', link: { key: 'wgs-leadership-retreats', text: 'Working Genius for leadership retreats' } },
        { name: 'Next: core values, mission, and vision', body: 'Once your team knows how each person works best, we help you name the values you actually live, turn each one into behavior people can see, and draft a mission and vision your team helped write. Often the second day of an offsite.', link: { key: 'coreValues', text: 'Core values, mission, and vision' } },
        { name: 'One-to-one coaching and leader debriefs', body: 'A private walk-through of your results, then coaching on how to lead from your geniuses and staff around your frustrations. Fully virtual in any time zone, or in person when we’re already with your team.', link: { key: 'wgs-coach', text: 'Working Genius coaching' } },
        { name: 'We come to you, anywhere', body: 'Travel is quoted at cost, up front. We work with your office, hotel, resort, or retreat venue, in the United States or internationally. If your team is remote or hybrid, we run the same session live online.', link: { key: 'wgs-virtual-workshops', text: 'Virtual Working Genius workshops' } },
        { name: 'Free lunch-and-learns', body: 'A short, no-cost introduction to Working Genius for chambers of commerce, BNI chapters, business associations, and peer groups. A first look at the model, not a full workshop. Tell us about your group and we’ll suggest a format.', link: { key: 'wgs-cost', text: 'See Working Genius pricing' } },
        { name: 'Public workshops', body: 'Open-enrollment mornings for owners and leaders who want to experience the model first, with your own assessment and report.', link: { key: 'cs-greater-akron-chamber-workshop', text: 'Our December 15 workshop for Greater Akron Chamber members' } },
        { name: 'Hiring and role design', body: 'Working Genius and the Ideal Team Player model, used together to design roles and hire the right people.', link: { key: 'growTeam', text: 'More on growing your team' } },
      ],

      howHeading: 'How it works',
      how: [
        { name: 'A short call', body: 'Who, what, where, when, and what a win looks like.' },
        { name: 'We design it', body: 'Format, length, and examples built for your group.' },
        { name: 'Assessments', body: 'Attendees take the Working Genius assessment beforehand. We handle the logistics.' },
        { name: 'The session', body: 'In person at your location, or live online.' },
        { name: 'Follow-through', body: 'Results, a team map for workshops, and options to go deeper with coaching or a follow-up session.' },
      ],

      // Survey figures and quotes confirmed by Matt from his files (2026-12-06). Anonymous post-session survey comments,
      // quoted exactly, without names.
      proofHeading: 'What teams tell us',
      proofLead: 'At our two most recent events, nearly 90% of participants rated their session 5 out of 5 for usefulness (4.9 out of 5 average; 100% rated it a 4 or 5), from anonymous post-session surveys.',
      // Liz W. (Matt, 2026-12-18): written permission on file; generic title; Dec 15, 2026 workshop in Cuyahoga Falls
      // co-hosted by No Alumni and Maple Creek Advisors for interested Greater Akron Chamber members. Quoted exactly.
      quotes: [
        { text: 'It shifts the conversation from who people are to how people naturally contribute.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' },
        { text: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.', source: 'A recent keynote attendee, anonymous post-session survey' },
        { text: 'Think about people\u2019s geniuses when deciding who to include in a specific meeting.', source: 'A recent workshop participant, anonymous post-session survey' },
      ],

      leadsHeading: 'Who leads this work',
      leads: ['greg', 'matt', 'josh'],
      // Page-specific lines for the leads, in place of their usual short bio.
      leadNotes: {
        matt: 'Matt, an experienced CFO and leader who has completed the Working Genius certification course, connects Working Genius to the numbers: where time and payroll go, and how a better-fit team shows up in productivity and profit.',
        josh: 'Josh built and sold his own construction company and coaches owners and leadership teams. He’s an EOS Implementer and brings Working Genius into the conversations owners have about seats, trust, and follow-through.',
      },

      faq: [
        {
          q: 'Do you deliver Working Genius sessions outside Ohio?',
          a: 'Yes. We’re based in Northeast Ohio and lead sessions in person across the United States and internationally, including a keynote for the Private Physicians Alliance in St. Petersburg, Florida, a workshop at the Texas headquarters of Rush Enterprises, and a leadership team retreat in Aruba, and live online for teams anywhere.',
        },
        {
          q: 'Can a Working Genius workshop be done virtually?',
          a: 'Yes. We run live, interactive virtual workshops and debriefs for remote and hybrid teams in any time zone. Everyone takes the assessment beforehand, and we work through the team map together on screen.',
        },
        {
          q: 'Who leads your Working Genius sessions?',
          a: 'Sessions are led by Greg Snyder, a Certified Working Genius Facilitator, with Matt LaFleur, an experienced CFO and leader, and business coach Josh Muller.',
        },
        {
          q: 'What is the Working Genius assessment?',
          a: 'A short online assessment from The Table Group that identifies each person\u2019s two working geniuses, two working competencies, and two working frustrations. We set it up for your team and walk everyone through the results.',
        },
        {
          q: 'Is Working Genius a personality test?',
          a: 'No. It’s a productivity model about how work gets done. It shows which kinds of work give each person energy and which wear them down, so you can put people where they do their best work.',
        },
        {
          q: 'How is Working Genius different from DiSC?',
          a: 'DiSC describes behavioral tendencies and communication styles. Working Genius looks at the work itself: which of the six kinds of work give each person energy, which wear them down, and where a team’s work tends to stall. Liz W., a consultant who attended our December 2026 workshop, put it this way: “While traditional DiSC assessments provide valuable insight into behavioral tendencies and communication styles, I found the Working Genius model considerably less cumbersome and more actionable in understanding how individuals contribute to the actual progression of work.”',
        },
        {
          q: 'Who’s it for?',
          a: 'Owners, leadership teams, and whole teams of any size, in any industry. We work with a single leader, a leadership team, a department, or a whole company, in person or live online.',
        },
        {
          q: 'Who created The 6 Types of Working Genius?',
          a: 'Patrick Lencioni and The Table Group created the model. Working Genius is a trademark of The Table Group. Maple Creek Advisors is Working Genius certified, and our sessions are led by Greg Snyder, a Certified Working Genius Facilitator, with Matt LaFleur and Josh Muller.',
        },
        {
          q: 'What is the difference between a working genius, a competency, and a frustration?',
          a: 'Each person has two working geniuses, which give them energy and joy; two working competencies, which they can do fairly well for a while; and two working frustrations, which drain them even when they do them well. Most burnout comes from spending too much of the day in frustrations.',
        },
        {
          q: 'How do I take the Working Genius assessment?',
          a: 'The assessment is available online from The Table Group at workinggenius.com. If you want to use it with your team, start with a short conversation with us: we set up assessments for everyone, build a team map, and walk through the results together.',
        },
        {
          q: 'How much does a Working Genius keynote or workshop cost?',
          a: 'Fees depend on the event host, location, venue, group size, format, and follow-up. We agree on scope and fees before anything is scheduled. Tell us about your event and we’ll send a clear proposal.',
        },
        {
          q: 'Can you lead Working Genius at our leadership retreat or offsite?',
          a: 'Yes. We build a Working Genius session into your retreat or offsite at your venue, wherever it is, and end with a plan your team carries home. In December 2026 we spent two days on site at a leadership team retreat in Aruba for a growth-stage, world-class concierge medical care company: Working Genius on day one, then setting core values together on day two. The team left knowing their Working Genius types, more aligned, and with a first draft of their company core values.',
        },
        {
          q: 'What comes after a Working Genius session?',
          a: 'Many teams go on to core values, mission, and vision. Working Genius answers how each of us does our best work. Core values answer what we stand for and what that looks like in behavior. We lead both, often as a two-day leadership offsite, in person anywhere or live online.',
        },
        {
          q: 'Do you offer a free introduction to Working Genius?',
          a: 'Yes. We offer free Working Genius lunch-and-learns for chambers of commerce, BNI chapters, business associations, and peer groups, as a first look at the model. Tell us about your group and we’ll suggest a format.',
        },
        {
          q: 'How does Working Genius help reduce turnover?',
          a: 'People who spend more of their day on work that gives them energy are more engaged and less likely to burn out or leave. Working Genius shows where each person fits and where work is draining good people. It doesn’t replace fair pay or good management, but it removes a common, fixable reason people leave.',
        },
        {
          q: 'Is Working Genius worth the investment?',
          a: 'For most teams, the larger cost is the one already being paid: time lost in stalled handoffs, good people burning out on the wrong work, and hires that don’t fill the real gap. Working Genius makes those costs visible and gives you specific changes to address them. Because Matt is an experienced CFO, we can tie those changes to the numbers you already track.',
        },
        {
          q: 'How does it fit with the rest of your work?',
          a: 'Working Genius often starts the conversation. From there it connects naturally to coaching, to clear ownership of every seat, and to hiring with the Ideal Team Player model.',
        },
        {
          q: 'How do we get started?',
          a: 'Book a 20-minute call or email hello@maplecreekadvisors.com. We’ll ask about your team, your goals, and your dates, then recommend where to start.',
        },
      ],

      closingHeading: 'Find the work your team was made for.',
      closingBody: 'Tell us about your team and where you are. We work in person anywhere, or live online, and we’ll recommend where to begin.',
      credit: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.',
    },
  };
}
