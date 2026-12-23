// Copy for the seasonal page at /welcome/ and the home invitation that links to it (drafted 2026-12-23 from Matt's
// brief "Build the Maple Creek Advisors holiday and New Year 2027 message"). Timing lives in src/season.mjs.
// Pending review by Josh and Matt before publishing:
//   - Josh's note: holiday text as Josh wrote it, without the date (Matt, 2026-12-23); January and evergreen tense edits approved.
//   - The hiring story and the dashboard row are illustrative, with no real client behind them.
//   - The client prepay offer and workshop place are not on the site: Josh covers them in his letter and invoicing (Matt, 2026-12-23).
// House rules: no prices, no promised outcomes, no invented dates or availability, never the word for client quotes.

export default function welcomeContent(site) {
  const name = site.siteName;
  return {
    // Metadata stays the same in every state and never mentions the offer, so cached previews are never stale.
    title: `Welcome to ${name}: A Note from Josh Muller`,
    description: `A note from Josh Muller, and what owners and operators can work on with Josh Muller, Greg Snyder, and Matt LaFleur at ${name}.`,

    banner: {
      holiday: { text: 'Happy holidays from Maple Creek.', link: 'See what’s ahead in 2027' },
      newyear: { text: 'Happy New Year from Maple Creek Advisors.', link: 'See what’s ahead in 2027' },
      dismiss: 'Dismiss this message',
    },

    eyebrow: { holiday: 'A holiday note from Josh Muller', newyear: 'A New Year note from Josh Muller', evergreen: 'A note from Josh Muller' },
    headline: {
      holiday: 'Happy holidays, and welcome to 2027.',
      newyear: 'Happy New Year from Maple Creek Advisors.',
      evergreen: `Welcome to ${name}.`,
    },

    // Josh's note. The second paragraph is from Josh's 2027 client letter draft (added 2026-12-23).
    note: {
      holiday: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'My favorite part of working together is hearing what happened after our meetings. I love seeing you have the tough conversation, make a change stick, or get some of your time back.',
        'I hope you get some time over the holidays to put work down and enjoy the people you’re building all this for.',
        'Maple Creek Coaching is now Maple Creek Advisors. You and I will keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I’ll have more people at the table to help.',
      ],
      newyear: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'My favorite part of working together is hearing what happened after our meetings. I love seeing you have the tough conversation, make a change stick, or get some of your time back.',
        'I hope you got some time over the holidays to put work down and enjoy the people you’re building all this for.',
        'Maple Creek Coaching is now Maple Creek Advisors. You and I keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I have more people at the table to help.',
      ],
      evergreen: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'My favorite part of working together is hearing what happened after our meetings. I love seeing you have the tough conversation, make a change stick, or get some of your time back.',
        'Maple Creek Coaching is now Maple Creek Advisors. Coaching continues, and you and I keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I have more people at the table to help.',
      ],
    },
    signature: 'Josh Muller',
    signatureRole: 'Visionary, Facilitator, Speaker, and Coach',

    exampleEyebrow: 'An illustrative example',
    exampleHeading: 'Is it time to hire?',
    exampleIntro: 'The owner of a growing company is working nights and weekends and wonders whether it is time to add someone. Here is how that question can move through all three of us.',
    example: [
      { who: 'josh', step: 'What should come off your plate?', body: 'Josh Muller, who built and sold a company of his own before he started coaching owners, starts there. Together they list the work only the owner should keep, and the work that keeps pulling the owner away from it.' },
      { who: 'greg', step: 'Who should own the work?', body: 'Greg Snyder, a Certified Working Genius Facilitator, helps the team see what kind of work is on that list, who already gets energy from it, and what a new role would need to cover.' },
      { who: 'matt', step: 'Can the business carry the cost?', body: 'Matt LaFleur, an experienced CFO and leader, tests the cost of the role against a forward forecast, so the owner can see when the role pays for itself, and whether a better process or a practical use of AI could free up that time instead.' },
    ],
    // Illustrative visuals for Josh's and Greg's steps (fictional, no real client).
    plate: {
      title: 'Where the owner’s week goes',
      keep: 'Only the owner',
      hand: 'Could be handed off',
      parts: [
        { name: 'Vision and key relationships', share: 30, keep: true },
        { name: 'Sales follow-up', share: 25 },
        { name: 'Scheduling and admin', share: 25 },
        { name: 'Invoicing', share: 20 },
      ],
      note: 'Illustrative split, not real data.',
    },
    owners: {
      title: 'Who gets energy from the work?',
      people: ['Owner', 'Office manager', 'New role'],
      tasks: [
        { name: 'Sales follow-up', fit: [1, 0, 2] },
        { name: 'Scheduling', fit: [0, 2, 1] },
        { name: 'Invoicing', fit: [0, 1, 2] },
      ],
      key: { 2: 'Gets energy from it', 1: 'Can do it', 0: 'Drains them' },
      note: 'Illustrative, not a Working Genius report.',
    },
    pathsLabel: 'The paths on the table',
    paths: ['Hire for the role', 'Fix a process first', 'Free up the time with AI'],
    chart: {
      title: 'When does the role pay for itself?',
      cost: 'Cost of the role',
      value: 'Value of the time freed up',
      mark: 'Break-even',
      axis: 'Months after the hire',
      note: 'Illustrative shape, not real data.',
    },
    decisionLabel: 'The decision',
    decision: 'Hire a part-time operations coordinator this quarter. The owner leads the search, and we check progress together in 90 days.',
    exampleNote: 'Illustrative only. Not a real client.',

    // Survey figures and quote as confirmed by Matt (two November 2026 events). Quote exactly as written, anonymous.
    proof: {
      eyebrow: 'From the room',
      heading: 'What owners and teams told us.',
      stats: [
        { value: '4.9', of: '5', share: 0.98, label: 'average usefulness rating' },
        { value: '100%', share: 1, label: 'rated their session a 4 or 5' },
      ],
      quote: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.',
      source: 'A recent keynote attendee, anonymous post-session survey',
      note: 'Ratings from anonymous post-session surveys at two of our November 2026 events.',
    },

    // From Josh's letter: the operating system and the one-page dashboard. Every row below is fictional.
    build: {
      eyebrow: 'What we’ll build together',
      heading: 'A simple operating system, on one page.',
      body: [
        'Together we put a simple operating system in place for your business: clear roles, repeatable processes, and a steady meeting routine.',
        'You get a one-page web dashboard you own and control. It shows the numbers that matter, who’s responsible for what, and where work is getting stuck. We update it together as your priorities change.',
      ],
      mock: {
        label: 'A sample dashboard, illustrative only. Every figure is fictional.',
        company: 'Sample Company',
        view: 'This quarter',
        tiles: [
          { name: 'Proposals sent', value: '9', unit: 'this month', delta: '3 more than last month', dir: 'up', good: true, trend: [4, 6, 5, 7, 6, 8, 9] },
          { name: 'Days to invoice', value: '7', unit: 'days', delta: '5 fewer than last quarter', dir: 'down', good: true, trend: [12, 12, 11, 10, 9, 8, 7] },
          { name: 'Open roles', value: '1', unit: 'in interviews', delta: 'Operations coordinator', dir: 'flat', good: true, trend: [0, 0, 1, 1, 1, 1, 1] },
        ],
        ring: { title: 'Quarterly priorities', done: 2, total: 3, label: 'on track' },
        weeks: { title: 'Weekly meetings held', values: [1, 1, 1, 0, 1, 1, 1, 1], label: '7 of the last 8 weeks' },
        cols: ['Priority', 'Owner', 'Status', 'Next step'],
        rows: [
          ['Follow up on open quotes', 'Sales lead', 'SL', 'ok', 'Three calls by Friday'],
          ['Hire an operations coordinator', 'Owner', 'OW', 'ok', 'Second interviews next week'],
          ['Approve the new job-costing sheet', 'Owner', 'OW', 'stuck', 'Waiting on approval'],
        ],
        status: { ok: 'On track', stuck: 'Stuck' },
      },
    },

    workEyebrow: 'What you can work on with us',
    workHeading: 'Start with the question on your mind.',
    groups: [
      {
        heading: 'The work we do together',
        items: [
          {
            q: 'What decision have I been putting off?',
            lead: 'Josh Muller · advisory coaching, vision, mission, and leadership alignment',
            body: 'We start with the decision you keep putting off. Together we agree on a priority, a person responsible, and a date to revisit it.',
            links: [{ key: 'coaching', text: 'Business coaching' }, { key: 'coreValues', text: 'Core values, mission, and vision' }],
          },
          {
            q: 'Is the right person doing the right work?',
            lead: 'Greg Snyder · team development, role definition, and The 6 Types of Working Genius',
            body: 'Workshops for your team, then follow-up in coaching, so you keep applying what you learn. A common place to start is the handoff between the people who come up with ideas and the people who carry them through.',
            links: [{ key: 'workingGenius', text: 'Working Genius' }, { key: 'growTeam', text: 'Grow your team' }],
          },
          {
            q: 'Why does everything still run through me?',
            lead: 'Matt LaFleur · operations, systems, practical AI training, and financial education',
            body: 'We help your team build a simple operating system and the one-page dashboard above, tailored over time to your people, priorities, key measures, and processes.',
            ai: 'For AI, we start with one repeatable task, such as turning approved meeting notes into a draft action list that a person checks before anyone acts on it.',
            links: [{ key: 'growBusiness', text: 'Grow your business' }],
          },
        ],
      },
      {
        heading: 'Optional engagements',
        items: [
          {
            q: 'Can we afford this, and when?',
            lead: 'CFO-level financial coaching, by agreement',
            body: 'A twice-yearly or quarterly conversation with Matt. He helps you read your P&L, build a working forecast, and use both to make decisions like hiring with more confidence. This is coaching, not tax preparation, bookkeeping, audit, or assurance work.',
            links: [{ key: 'profit', text: 'Profit Levers Calculator' }],
          },
          {
            q: 'When do I get time to think?',
            lead: 'Retreat to Advance',
            body: 'Time away from daily tasks to make decisions, and leave with next steps that each have an owner. Choose a facilitated cohort with other owners, or a private retreat for your own company. Ask us what is open.',
            links: [{ key: 'services', anchor: 'retreats', text: 'Retreat to Advance' }],
          },
        ],
      },
      {
        heading: 'Community and resources',
        center: true,
        items: [
          {
            q: 'Where can I learn alongside other owners?',
            lead: 'BUILD',
            logo: 'build',
            body: 'BUILD is a separate peer community for business owners, with no pitch. Joining is voluntary, and BUILD meetings never require working with us.',
            links: [{ key: 'build', text: 'About BUILD' }],
          },
          {
            q: 'What else is on the way?',
            lead: 'In development',
            body: 'A calendar of relevant business events through BUILD you can subscribe to, short training videos, practical materials, and a curated library of business books. We will share each one when it is ready.',
          },
          {
            q: 'What if I need help we don’t offer?',
            lead: 'Introductions, by request',
            body: 'For marketing, sales training, or fractional HR, we can introduce you to outside specialists. They are independent, not part of our team, and not included in our fees.',
          },
        ],
      },
    ],


    closingHeading: { holiday: 'Talk through a 2027 priority.', newyear: 'Talk through a 2027 priority.', evergreen: 'Talk through a priority.' },
    closingBody: 'Pick a time with Josh, or email us. Bring the decision you keep putting off.',
    emailLabel: 'Email us',
    emailSubject: 'A priority to talk through',
    trademark: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.',
  };
}
