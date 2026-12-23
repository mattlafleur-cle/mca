// Copy for the seasonal page at /welcome/ and the home invitation that links to it (drafted 2026-12-23 from Matt's
// brief "Build the Maple Creek Advisors holiday and New Year 2027 message"). Timing lives in src/season.mjs.
// Pending review by Josh and Matt before publishing:
//   - Josh's note is his text from the brief, unchanged for the holiday state. The January and evergreen versions
//     are light tense edits that Josh has not yet approved.
//   - The hiring story and the dashboard row are illustrative, with no real client behind them.
//   - The client offer (prepay savings and the workshop place) is behind promotion.approved in src/season.mjs.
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

    // Josh's note. `holiday` is exactly as Josh wrote it.
    note: {
      holiday: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'I hope you get some time over the holidays to put work down and enjoy the people you’re building all this for.',
        'In January, Maple Creek Coaching becomes Maple Creek Advisors. You and I will keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I’ll have more people at the table to help.',
      ],
      newyear: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'I hope you got some time over the holidays to put work down and enjoy the people you’re building all this for.',
        'Maple Creek Coaching is now Maple Creek Advisors. You and I keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I have more people at the table to help.',
      ],
      evergreen: [
        'Thank you for trusting me with the questions that are hard to answer on your own. I especially appreciate the conversations that start with, “I’ve been thinking about this for a while.”',
        'Maple Creek Coaching is now Maple Creek Advisors. Coaching continues, and you and I keep working together. When a decision calls for a closer look at your team, your systems or your numbers, I have more people at the table to help.',
      ],
    },
    signature: 'Josh Muller',
    signatureRole: 'Coaching, leadership, and vision',

    exampleEyebrow: 'An illustrative example',
    exampleHeading: 'Is it time to hire?',
    exampleIntro: 'The owner of a growing company is working nights and weekends and wonders whether it is time to add someone. Here is how that question can move through all three of us.',
    example: [
      { who: 'josh', step: 'What should come off your plate?', body: 'Josh Muller, who built and sold a company of his own before he started coaching owners, starts there. Together they list the work only the owner should keep, and the work that keeps pulling the owner away from it.' },
      { who: 'greg', step: 'Who should own the work?', body: 'Greg Snyder, a Certified Working Genius Facilitator, helps the team see what kind of work is on that list, who already gets energy from it, and what a new role would need to cover.' },
      { who: 'matt', step: 'Can the business carry the cost?', body: 'Matt LaFleur, an experienced CFO and leader, tests the cost of the role against a forward forecast, so the owner can see what the hire needs to free up or bring in.' },
    ],
    decisionLabel: 'The decision',
    decision: 'Hire a part-time operations coordinator this quarter. The owner leads the search, and we check progress together in 90 days.',
    exampleNote: 'Illustrative only. Not a real client.',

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
            body: 'Workshops for your team, then follow-up in coaching. A common place to start is the handoff between the people who come up with ideas and the people who carry them through.',
            links: [{ key: 'workingGenius', text: 'Working Genius' }, { key: 'growTeam', text: 'Grow your team' }],
          },
          {
            q: 'Why does everything still run through me?',
            lead: 'Matt LaFleur · operations, systems, practical AI training, and financial education',
            body: 'We help your team build a simple operating system: clear roles, repeatable processes, and a meeting routine. Your company gets a one-page web dashboard it owns and controls, tailored over time to your people, priorities, key measures, and processes.',
            dashboard: {
              caption: 'A sample dashboard row (illustrative)',
              cols: ['Measure', 'Owner', 'Next step'],
              row: ['Proposals sent this month', 'Sales lead', 'Follow up on the three open quotes by Friday'],
            },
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
            body: 'We connect your P&L and a forward forecast to a decision like hiring, in a twice-yearly or quarterly conversation. This is coaching, not tax preparation, bookkeeping, audit, or assurance work.',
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
        items: [
          {
            q: 'Where can I learn alongside other owners?',
            lead: 'BUILD',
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

    // Current clients only. Rendered only while promotion.approved is true, and kept visually apart from the main
    // invitation. `offer` shows through December 31, 2026; `after` replaces it from January 1, 2027.
    clients: {
      heading: 'Already working with Josh?',
      offer: 'Ask about saving 10% when you prepay for three, six or twelve months by December 31, 2026. Reply to Josh’s letter for your individual quote and payment instructions.',
      gift: 'Separately, the owner or operator of each current client company is welcome to one complimentary place at a Working Genius workshop, whether or not you prepay.',
      after: 'Ask Josh about Working Genius workshop details for your company.',
    },

    closingHeading: { holiday: 'Talk through a 2027 priority.', newyear: 'Talk through a 2027 priority.', evergreen: 'Talk through a priority.' },
    closingBody: 'Pick a time with Josh, or email us. Bring the decision you keep putting off.',
    emailLabel: 'Email us',
    emailSubject: 'A priority to talk through',
    trademark: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.',
  };
}
