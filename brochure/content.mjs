// Maple Creek Advisors 2027 services brochure: every word and number in one place.
// Edit here, then run `npm run all` in brochure/ to rebuild the PDFs and re-run the checks.
// House rules: no em or en dashes, no service prices, no invented results, quotes, credentials or dates.
// Every example, name, figure and dashboard row below is fictional and labeled illustrative on the page.

export const contact = {
  site: 'maplecreekadvisors.com',
  siteUrl: 'https://maplecreekadvisors.com/',
  email: 'hello@maplecreekadvisors.com',
  // The QR code opens Matt's 20-minute intro call (Matt, 2026-12-24). Same link as the website's main button.
  bookingUrl: 'https://cal.com/mattlafleur/20-minute-intro-call-with-maple-creek-advisors',
  bookingLabel: 'Scan to book a 20-minute intro call',
  offices: 'Offices in Cuyahoga Falls, Elyria and Lakewood, Ohio',
};

// The hiring math on the financial page. Change the inputs; the page and the checks recompute everything.
export const hire = {
  monthlyCost: 6000, // fully loaded monthly employment cost of the role
  margin: 0.4, // contribution margin on new sales
  collectionDays: 45, // how long customers take to pay
};
export const salesNeeded = () => hire.monthlyCost / hire.margin;

export const meta = {
  title: 'Maple Creek Advisors: Coaching, Financial Guidance and Practical Systems for Business Owners (2027 Edition)',
  subject: 'Services brochure for owners and operators of growing companies',
  edition: '2027 edition',
};

export const people = {
  josh: { name: 'Josh Muller', photo: 'josh-muller.jpg', leads: 'Advisory coaching, vision, mission and leadership alignment', question: 'What should only you be doing, and what decision have you been putting off?' },
  greg: { name: 'Greg Snyder', photo: 'greg-snyder.jpg', leads: 'Team development, role definition and The 6 Types of Working Genius', question: 'Is the right person doing the right work, and where do handoffs break?' },
  matt: { name: 'Matt LaFleur', photo: 'matt-lafleur.jpg', leads: 'Operations, systems, practical AI training and financial education', question: 'What do the numbers say, and what system will keep the work moving?' },
};

export const pages = {
  cover: {
    kicker: 'Maple Creek Advisors',
    headline: 'What still lands on your desk?',
    sub: 'Coaching, financial guidance and practical systems for business owners and their teams.',
  },

  decision: {
    eyebrow: 'Start with one decision',
    question: 'Can we afford to hire someone, and would it actually give me time back?',
    intro: 'Most owners don’t come to us with a tidy project. They come with a question like this one, the kind that has been sitting on the desk for months. It is a people question, a money question and a systems question at the same time. We’ll follow this one illustrative question through every page.',
    changeHeading: 'Maple Creek Coaching is now Maple Creek Advisors.',
    change: 'Coaching continues. What’s new is that you can bring the people who do the work into the conversation, and get help putting decisions into practice: on your team, in your systems and in your numbers. You work with the advisor who fits the question, and others join when the work calls for it.',
    teamHeading: 'Three people, three questions',
  },

  leadership: {
    eyebrow: 'Leadership and coaching',
    who: 'josh',
    headline: 'First, decide what only you should do.',
    lead: 'Josh built and sold a company of his own before he started coaching owners. He starts with the decision you keep putting off, then helps you sort the work only you should keep from the work that keeps pulling you away from it.',
    keepLabel: 'Only you',
    keep: ['Setting direction and priorities', 'Key customer and partner relationships', 'Hiring and developing leaders'],
    handLabel: 'Could move to someone else',
    hand: ['Chasing proposal approvals', 'Scheduling and daily coordination', 'Building weekly reports by hand'],
    priorityLabel: 'A sample 90-day priority',
    priority: [
      ['Priority', 'Decide whether to hire an operations coordinator'],
      ['Responsible', 'The owner, with the office manager'],
      ['First action', 'List every task the role would take over, with hours per week'],
      ['Review date', 'Day 90, at the next planning session'],
    ],
    rhythmHeading: 'How the planning fits together',
    rhythm: [
      ['Annual plan', 'Where the business is going this year, and the few things that matter most.'],
      ['90-day priorities', 'Each one has a person responsible and a date to revisit it.'],
      ['Advisory conversations', 'Recurring sessions on the decisions in front of you, on a schedule we agree on together.'],
      ['Review and reset', 'What got done, what didn’t, and what comes next.'],
    ],
  },

  people: {
    eyebrow: 'People and roles',
    who: 'greg',
    headline: 'A missing role, or a missed handoff?',
    lead: 'Before you hire, Greg helps your team see whether the work truly needs a new person, or whether it is falling between two people who already have it.',
    testHeading: 'Two different problems',
    tests: [
      ['It’s probably a missing role if', ['The work has no natural owner on the team', 'It drains everyone who touches it', 'It keeps landing back on the owner']],
      ['It’s probably a missed handoff if', ['Someone owns each step, but work stalls between them', 'People assume the other person has it', '“Done” means something different to each side']],
    ],
    handoffHeading: 'An illustrative handoff: sales to operations',
    handoff: [
      ['Trigger', 'The customer signs the proposal.'],
      ['Responsible', 'The operations lead takes over from the salesperson.'],
      ['Definition of done', 'Kickoff is scheduled and the scope and dates are confirmed with the customer within two business days.'],
    ],
    workshopHeading: 'Workshops, then follow-through',
    workshop: 'Greg is a Certified Working Genius Facilitator. A workshop helps your team see the kinds of work that give each person energy and the kinds that wear them down, and where your handoffs break. Then we apply what you learned in follow-up coaching, so it shows up in roles, meetings and hiring decisions, not just a good afternoon.',
    trademark: 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group.',
  },

  operations: {
    eyebrow: 'Operations and practical AI',
    who: 'matt',
    headline: 'A simple operating system, on one page.',
    lead: 'Matt helps your team build a simple operating system: clear roles, repeatable processes and a steady meeting routine. Your company gets a one-page web dashboard it owns and controls, tailored over time to your people, priorities, key measures and processes.',
    dashLabel: 'A one-page dashboard excerpt (illustrative)',
    dashCols: ['Measure', 'Current', 'Target', 'Owner', 'Review'],
    dashRows: [
      ['Proposals awaiting approval', '8', '3 or fewer', 'Sales lead', 'Friday', 'off'],
      ['Jobs started on schedule', '9 of 10', '9 of 10', 'Operations lead', 'Monday', 'on'],
      ['Invoices sent within 2 days', '70%', '90%', 'Office manager', 'Friday', 'off'],
    ],
    status: { on: 'On target', off: 'Needs attention' },
    updateHeading: 'How you keep it current',
    update: 'Each measure has one owner, who updates it before the weekly meeting. The meeting starts with the page, not a stack of reports. When priorities change, we change the page together. It runs on the numbers your team enters, so it doesn’t depend on connecting to every system you use.',
    aiHeading: 'One practical AI workflow, with a person in charge',
    ai: [
      ['Approved notes', 'The meeting notes your team has already agreed on.'],
      ['AI drafts', 'A tool turns them into a draft action list: task, owner, due date.'],
      ['A person checks', 'Someone named reviews, corrects and approves every item.'],
      ['Into the dashboard', 'Only approved actions go on the page and get assigned.'],
    ],
    aiNote: 'We teach your team to run this on its own, starting with one repeatable task.',
  },

  finance: {
    eyebrow: 'Financial clarity',
    who: 'matt',
    headline: 'What would the hire need to bring in?',
    lead: 'Matt is an experienced CFO and leader. In an optional financial coaching conversation, he walks you through your P&L and a forward forecast, and ties them to the decision in front of you.',
    stepsHeading: 'The math, step by step',
    cashHeading: 'Profit is not cash',
    cash: (days) => `Even if the new sales arrive, timing matters. If customers pay ${days} days after you invoice, payroll for the new role goes out weeks before the first payments come in. Plan the cash to bridge that gap before you post the job.`,
    bringHeading: 'What you bring',
    bring: ['Your last 12 months of P&L', 'Your current cash balance and what customers owe you', 'A rough description of the role'],
    decideHeading: 'What you can decide afterward',
    decide: ['Hire now, with a cash plan', 'Hire later, when a sales level you set is reached', 'Free up the time another way first, with a process fix or a practical use of AI'],
    scope: 'Financial coaching is offered twice a year or quarterly, by agreement. It is coaching, not tax preparation, bookkeeping, audit, assurance or ongoing outsourced CFO work.',
  },

  retreat: {
    eyebrow: 'Retreat to Advance',
    headline: 'Time away from the daily work, to decide.',
    lead: 'A retreat gives owners time away from daily tasks to make decisions, and to leave with next steps that each have a person responsible.',
    cols: ['', 'Facilitated cohort', 'Private company retreat'],
    rows: [
      ['Who attends', 'Owners from several companies, learning from each other', 'Your own leadership team'],
      ['The question to bring', '“What would give me back ten hours a week?”', '“Who owns what, now that we are growing?”'],
      ['What you leave with', 'Your top priorities for the year, each with a first step', 'A shared plan, with names and dates on every next step'],
      ['How it is arranged', 'Dates and location are set for the whole group', 'Dates, place and agenda are scoped in your proposal'],
    ],
    rowNote: 'Illustrative questions and takeaways.',
    beyondHeading: 'Beyond the engagement',
    beyond: [
      ['BUILD', 'A separate peer community for business owners, with no pitch. Joining is voluntary, and BUILD never requires working with us.'],
      ['Visibility, if you want it', 'Any listing, mention or introduction is opt-in, and each one is a separate permission.'],
      ['In development', 'A subscribable calendar of business events through BUILD, short training videos, practical materials and a curated library of business books. We’ll share each one when it’s ready.'],
      ['Specialist introductions', 'For marketing, sales training or fractional HR, we can introduce you to outside specialists by request. They are independent and not included in our fees.'],
    ],
  },

  start: {
    eyebrow: 'Choosing where to start',
    headline: 'Start with the bottleneck you feel most.',
    matches: [
      ['The same problems keep landing on your desk', 'Advisory coaching'],
      ['Your team is stalled or stuck between people', 'A facilitated workshop'],
      ['You aren’t sure you can afford a hire', 'A financial conversation'],
      ['Too many priorities are competing', 'A retreat'],
    ],
    howHeading: 'How an engagement is set up',
    how: [
      'Ongoing membership covers your advisory coaching relationship over the year. Workshops, retreats and financial coaching can be added and are scoped separately.',
      'A written proposal spells out the participating leaders, the meeting plan, the annual retreat, fees and any optional services, before anything starts.',
      'People who join a single workshop are workshop attendees. Ongoing advisory participants are named in your proposal.',
      'You work with the advisor who fits the question. Not every advisor attends every meeting.',
    ],
    close: 'What decision would you like to make in the next 90 days?',
    closeSub: 'Bring it to a 20-minute conversation. No preparation needed.',
  },
};
