// Working Genius service pages under /working-genius/ (keynote speaker, leadership retreats, virtual workshops,
// physician practices). Drafted 2026-12-06 at Matt's direction to target searches from buyers (SEO and AI answers).
// Facts only from what Matt has confirmed: the Private Physicians Alliance keynote (named with permission), team
// workshops in Ohio and Texas including a Fortune 500 company (July 2025), the survey figures and anonymous quotes,
// travel quoted at cost, free lunch-and-learns, fees that depend on host, location, venue, and group size.
// Aruba retreat (December 8, 2026) confirmed by Matt 2026-12-09; client unnamed. No prices, no promised outcomes.

// team-workshop, coach, and cost added 2026-12-07 from Matt's "content batch 1" (BizDev draft), kept to confirmed facts:
// unconfirmed items in that draft (formats, durations, deliverable timing, coaching packages, discounts) are left out.
// Prices on the cost page: public workshops are announced with each workshop (the Dec 15, 2026 $99 price was removed 2026-12-16); free lunch-and-learns.
// Matt does not want The Table Group's assessment price quoted (2026-12-07). Keynote and other fees stay "quoted up front" per Matt (2026-12-06).
export const wgServiceSlugs = ['team-workshop', 'keynote-speaker', 'leadership-retreats', 'virtual-workshops', 'coach', 'cost', 'physician-practices'];

export default function wgServicesContent(site) {
  const name = site.siteName;
  const credit = 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.';
  const credential = 'Maple Creek Advisors is Working Genius certified. Sessions are led by Greg Snyder, a Certified Working Genius Facilitator, with Matt LaFleur and Josh Muller.';
  const proof = {
    heading: 'What attendees tell us',
    lead: 'At our two most recent events, nearly 90% of participants rated their session 5 out of 5 for usefulness (4.9 out of 5 average; 100% rated it a 4 or 5), from anonymous post-session surveys.',
  };
  const keynoteQuote = { text: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.', source: 'A recent keynote attendee, anonymous post-session survey' };
  // Liz W. (Matt, 2026-12-18): written permission, generic title, quoted exactly.
  const lizHiringQuote = { text: 'Imagine recruiting not simply to fill a vacancy, but to fulfill a missing functional strength within your organization.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' };
  const lizLeadershipQuote = { text: 'What impressed me most was its practical application to leadership, organizational development, workforce planning, and recruitment.', source: 'Liz W., consultant, Working Genius workshop for Greater Akron Chamber members, Cuyahoga Falls, December 2026' };
  const workshopQuote = { text: 'Think about people’s geniuses when deciding who to include in a specific meeting.', source: 'A recent workshop participant, anonymous post-session survey' };
  const ppa = 'A 90-minute general session, Unlocking Team Performance Through the Six Types of Working Genius, for about 250 practices, their physicians and office operators, at the Private Physicians Alliance 2026 Annual Meeting at The Vinoy in St. Petersburg, Florida, led by Matt LaFleur and Greg Snyder.';

  return {
    'wgs-keynote-speaker': {
      label: 'Working Genius keynote speaker',
      title: `Working Genius Keynote Speaker for Conferences and Events | ${name}`,
      description: 'An interactive Working Genius keynote for associations, annual meetings, chambers, and company events, with attendee assessments. In person anywhere, or live online.',
      serviceType: 'Working Genius keynote speaking',
      areaServedWide: true,
      eyebrow: 'Working Genius keynotes',
      headline: 'A Working Genius keynote built for your audience.',
      lead: 'An interactive session on The 6 Types of Working Genius for associations, annual meetings, chambers of commerce, and company events. Your attendees learn their own geniuses and leave with a shared language for how work gets done.',
      answer: 'Maple Creek Advisors delivers interactive keynotes and general sessions on The 6 Types of Working Genius, the productivity model from Patrick Lencioni and The Table Group. Attendees can take the assessment before the event and see their results on a private page, and the session uses examples from your industry. We speak in person anywhere in the United States and internationally, or live online.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'What the keynote covers',
          list: [
            'The six kinds of work every project needs, and the three stages work moves through',
            'Why people burn out on work that drains them, even when they do it well',
            'How to read your own two geniuses, two competencies, and two frustrations',
            'Where work stalls on a team, and what to change first',
            'How leaders put people on the work that gives them energy',
          ],
        },
        {
          heading: 'Built for',
          cards: [
            { name: 'Associations and annual meetings', body: 'General sessions and breakouts for members, tailored to the work your members do.' },
            { name: 'Chambers, BNI chapters, and business groups', body: 'Sessions for owners and leaders, including free lunch-and-learns as a first look at the model.' },
            { name: 'Company events and kickoffs', body: 'A shared language for a whole company, from the front line to the leadership team.' },
          ],
        },
        {
          heading: 'From the keynote to your members’ teams',
          paras: ['A keynote gives the whole room a shared language. Member companies that want to go further can book a private team workshop for their own team, in person or live online, and a two-day leadership offsite that adds core values, mission, and vision.'],
          links: [
            { key: 'wgs-team-workshop', text: 'Team workshops' },
            { key: 'wgs-leadership-retreats', text: 'Leadership retreats and offsites' },
          ],
        },
        {
          heading: 'What’s included',
          list: [
            'A planning call about your audience, goals, and format',
            'Examples and exercises built around your audience’s work',
            'Working Genius assessments for attendees before the event, with a private results page',
            'An interactive session, not a lecture',
            'Options to go deeper afterward with team workshops or coaching',
          ],
        },
      ],
      featured: { heading: 'A recent keynote', body: ppa, link: { key: 'cs-private-physicians-alliance', text: 'Read the case study' } },
      proof: { ...proof, quotes: [keynoteQuote] },
      leads: ['greg', 'matt', 'josh'],
      faq: [
        { q: 'How much does a Working Genius keynote cost?', a: 'Fees depend on the event host, location, venue, group size, format, and follow-up. Travel is quoted at cost, up front. We agree on scope and fees before anything is scheduled.' },
        { q: 'Can attendees take the Working Genius assessment before the keynote?', a: 'Yes. We set up the assessment for attendees before the event and give them a private page with their results, so the session is about them, not theory.' },
        { q: 'Do you speak outside Ohio?', a: 'Yes. We’re based in Northeast Ohio and speak in person across the United States and internationally, including the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida.' },
        { q: 'Can the keynote be virtual?', a: 'Yes. We deliver the same interactive session live online for virtual and hybrid events.' },
        { q: 'Who are the speakers?', a: 'Greg Snyder, a Certified Working Genius Facilitator; Matt LaFleur, an experienced CFO and leader; and Josh Muller, a business coach and EOS Implementer. We match the speakers to your audience.' },
        { q: 'Do you offer a free session for chambers and business groups?', a: 'Yes. We offer free Working Genius lunch-and-learns for chambers of commerce, BNI chapters, business associations, and peer groups.' },
      ],
      button: 'Ask about a keynote',
      credit,
    },

    'wgs-leadership-retreats': {
      label: 'Working Genius leadership retreats',
      title: `Working Genius for Leadership Retreats and Offsites | ${name}`,
      description: 'A Working Genius session built into your leadership retreat or offsite, at your venue anywhere, ending with a plan your team carries home.',
      serviceType: 'Working Genius sessions for leadership retreats and offsites',
      areaServedWide: true,
      eyebrow: 'Leadership retreats and offsites',
      headline: 'Bring Working Genius to your next leadership retreat.',
      lead: 'A Working Genius session built into your retreat or offsite, at your venue or destination. Your leadership team leaves knowing who should own what, where work stalls, and what to change first.',
      answer: 'Maple Creek Advisors builds Working Genius sessions into leadership retreats and offsites. Leaders take the assessment beforehand, then we map the team together, find where work stalls, and agree on specific changes to roles, meetings, and handoffs. We come to your venue anywhere in the United States or internationally, with travel quoted at cost, or run the session live online.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'How a retreat session runs',
          steps: [
            { name: 'Before', body: 'A planning call about your team and goals. Every leader takes the Working Genius assessment.' },
            { name: 'At the retreat', body: 'We read the team map together, find where work stalls, and talk through who should own what.' },
            { name: 'Before you leave', body: 'Specific changes to roles, meetings, and handoffs, written into a plan your team carries home.' },
            { name: 'After', body: 'Options for follow-up sessions, one-to-one coaching debriefs, or ongoing coaching.' },
          ],
        },
        {
          heading: 'The two-day team offsite',
          steps: [
            { name: 'Day one: Working Genius', body: 'Assessments before you arrive, then the team map and a working session on who should own what and where work stalls.' },
            { name: 'Day two: core values', body: 'Setting core values together: the values you live versus the ones you aspire to, the behaviors that show each one, and a mission and vision draft where wanted.' },
            { name: 'After', body: 'A written recap and a follow-up with the leader to keep the changes moving.' },
          ],
          paras: ['On site anywhere in the world, or split with live online pieces. Shorter formats work too: a single Working Genius session fits into any retreat agenda.'],
          links: [{ key: 'coreValues', text: 'More about core values, mission, and vision' }],
        },
        {
          heading: 'A recent retreat: Aruba',
          paras: ['In December 2026 we spent two days on site, more than 12 hours together, at a leadership team retreat in Aruba for a growth-stage, world-class concierge medical care company. Day one was The 6 Types of Working Genius. Day two was setting core values together. The leaders left knowing their six types of Working Genius, more aligned as a team, and with a first draft of the core values for their company.'],
          links: [{ key: 'cs-aruba-leadership-retreat', text: 'Read the Aruba case study' }],
        },
        {
          heading: 'Why leadership teams choose us',
          cards: [
            { name: 'Certified and practical', body: 'Greg Snyder is a Certified Working Genius Facilitator, and the firm is Working Genius certified.' },
            { name: 'Tied to how you run', body: 'Josh Muller is an EOS Implementer, so the session connects to seats, priorities, and meetings.' },
            { name: 'Tied to your numbers', body: 'Matt LaFleur is an experienced CFO and leader who connects team changes to the measures you track.' },
          ],
        },
        {
          heading: 'Where we can meet you',
          paras: ['At your office, a hotel, a resort, or your retreat venue, in the United States or internationally. Travel is quoted at cost, up front. For remote or hybrid leadership teams, we run the same session live online.'],
        },
      ],
      featured: { heading: 'Recent work with senior teams', body: 'In July 2025, Maple Creek Advisors and No Alumni led a Working Genius workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company. The teams told us it was the best training workshop they had ever had.', link: { key: 'cs-rush-enterprises', text: 'Read the case study' } },
      proof: { ...proof, quotes: [lizLeadershipQuote, workshopQuote] },
      leads: ['greg', 'josh', 'matt'],
      faq: [
        { q: 'How long is a Working Genius retreat session?', a: 'We design the length around your retreat agenda and goals. We agree on the format on a short planning call.' },
        { q: 'Do you travel to our retreat?', a: 'Yes. We come to your venue anywhere in the United States or internationally. Travel is quoted at cost, up front.' },
        { q: 'Can you help us set core values at the same retreat?', a: 'Yes. Core values, mission, and vision work is one of our core offerings, and it pairs naturally with Working Genius as the second day of a two-day offsite.' },
        { q: 'Can you combine Working Genius with strategic planning?', a: 'Yes. Josh Muller is an EOS Implementer, so Working Genius can sit alongside planning, priorities, and accountability work in the same retreat.' },
        { q: 'What does our team take home?', a: 'A team map, an understanding of each leader’s geniuses and frustrations, and specific changes to roles, meetings, and handoffs.' },
        { q: 'How much does it cost?', a: 'Fees depend on the format, length, location, venue, and group size. We agree on scope and fees before anything is scheduled.' },
      ],
      button: 'Plan a retreat session',
      credit,
    },

    'wgs-virtual-workshops': {
      label: 'Virtual Working Genius workshops',
      title: `Virtual Working Genius Workshops for Remote Teams | ${name}`,
      description: 'Live, interactive virtual Working Genius workshops and debriefs for remote and hybrid teams in any time zone, led by a Certified Working Genius Facilitator.',
      serviceType: 'Virtual Working Genius workshops and debriefs',
      areaServedWide: true,
      eyebrow: 'Virtual Working Genius workshops',
      headline: 'Working Genius for remote and hybrid teams, live online.',
      lead: 'Live, interactive Working Genius workshops and debriefs on video, for teams in any time zone. Everyone takes the assessment beforehand, and we work through the team map together on screen.',
      answer: 'Maple Creek Advisors runs live virtual Working Genius workshops for remote and hybrid teams. Everyone takes the assessment beforehand; then, together on video, we read the team map, find where work stalls, and agree on specific changes to roles, meetings, and handoffs. One-to-one coaching debriefs are fully virtual in any time zone.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'What a virtual workshop includes',
          list: [
            'Working Genius assessments for everyone before the session',
            'A team map that shows where your team has plenty of a genius, and where it’s missing',
            'Live discussion of where work stalls on your team, and why',
            'Specific changes to roles, meetings, and handoffs',
            'Options for one-to-one debriefs and follow-up sessions',
          ],
        },
        {
          heading: 'Good fits for virtual',
          cards: [
            { name: 'Remote and hybrid teams', body: 'Teams spread across cities or time zones, working together on screen.' },
            { name: 'Leadership teams between retreats', body: 'A focused session without the travel, or a follow-up to an in-person workshop.' },
            { name: 'One-to-one debriefs', body: 'A private walk-through of a leader’s results, and coaching on how to lead from their geniuses.' },
          ],
        },
      ],
      proof: { ...proof, quotes: [workshopQuote] },
      leads: ['greg', 'matt'],
      faq: [
        { q: 'Does Working Genius work as well online?', a: 'Yes. The assessment is taken online, and the team map and discussion work well on screen when everyone has their results in hand before the session.' },
        { q: 'Can people join from different time zones?', a: 'Yes. We schedule around your team, in any time zone.' },
        { q: 'Can some people be in a room and others remote?', a: 'Yes. We run hybrid sessions so everyone can take part.' },
        { q: 'How much does a virtual workshop cost?', a: 'Fees depend on the format, length, and group size. We agree on scope and fees before anything is scheduled.' },
        { q: 'Do you also work in person?', a: 'Yes. We lead sessions in person across the United States and internationally, with travel quoted at cost.' },
      ],
      button: 'Plan a virtual workshop',
      credit,
    },

    'wgs-team-workshop': {
      label: 'Working Genius team workshops',
      title: `Working Genius Team Workshop and Training | ${name}`,
      description: 'A hands-on Working Genius workshop for your team: assessments, a team map, and specific changes to roles, meetings, and handoffs. In person anywhere or online.',
      serviceType: 'Working Genius team workshops and training',
      areaServedWide: true,
      eyebrow: 'Working Genius team workshops',
      headline: 'Working Genius team workshops and training.',
      lead: 'A hands-on workshop for your team. Everyone takes the assessment beforehand; together we build your team map, find where work stalls, and agree on specific changes to roles, meetings, and handoffs.',
      answer: 'In a Working Genius team workshop, everyone takes the assessment beforehand. Together we build your team map, find where work stalls between ideas, decisions, and follow-through, and agree on specific changes to roles, meetings, and handoffs. Maple Creek Advisors is Working Genius certified, and we lead workshops in person anywhere or live online.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'Who it’s for',
          cards: [
            { name: 'Intact teams', body: 'Teams that work together every day and feel work stall between people.' },
            { name: 'Leadership teams', body: 'Teams that keep re-debating decisions or dropping follow-through.' },
            { name: 'Departments and whole companies', body: 'Office and field teams, and HR and L&D leaders who want a shared language managers will use.' },
          ],
        },
        {
          heading: 'What happens, step by step',
          steps: [
            { name: 'Planning call', body: 'Your goals, team size, the friction you see, and whether in person or virtual fits best.' },
            { name: 'Assessments', body: 'Everyone takes the official Working Genius assessment beforehand.' },
            { name: 'The model', body: 'The six types of work and the three stages every project moves through.' },
            { name: 'Your team map', body: 'Where the team is strong, where it has gaps, and where work stalls.' },
            { name: 'Commitments', body: 'Specific changes to who does what, written down before you leave.' },
          ],
        },
        {
          heading: 'What your team leaves with',
          list: [
            'Each person’s assessment report',
            'A team map of your team’s geniuses, competencies, and frustrations',
            'A shared language for how work moves from idea to done',
            'A short list of specific changes to roles, meetings, and handoffs, each with an owner',
          ],
        },
        {
          heading: 'Bring it to your industry',
          links: [
            { key: 'wgs-physician-practices', text: 'Physician practices' },
            { key: 'wg-churches-and-ministries', text: 'Churches and ministries' },
            { key: 'wg-construction-and-trades', text: 'Construction and the trades' },
            { key: 'wg-golf-cart-dealerships', text: 'Golf cart dealerships' },
          ],
        },
      ],
      featured: { heading: 'Recent team workshops', body: 'Rush Enterprises, a Fortune 500 company: a Working Genius workshop for two high-level teams at its Texas headquarters, delivered with No Alumni in July 2025. The teams told us it was the best training workshop they had ever had.', link: { key: 'cs-rush-enterprises', text: 'Read the Rush Enterprises case study' } },
      proof: { ...proof, quotes: [lizHiringQuote, workshopQuote] },
      leads: ['greg', 'matt', 'josh'],
      faq: [
        { q: 'How long is a Working Genius team workshop?', a: 'We design the length around your goals, from a short introduction to a full-day session for a leadership team, in person or live online. We agree on the format on a short planning call.' },
        { q: 'How many people can attend?', a: 'Workshops work for small teams and larger groups. Tell us your headcount and we’ll recommend a format. For very large audiences, a keynote may fit better.' },
        { q: 'Does everyone need to take the assessment first?', a: 'Yes. Each person takes the official assessment beforehand, so the session is spent on your team’s real results.' },
        { q: 'What if our team is in different locations?', a: 'We run the same workshop live online, or a hybrid session with some people in the room.' },
        { q: 'How much does it cost?', a: 'It depends on group size, length, format, and travel. We quote a fixed price up front after a 20-minute call.' },
      ],
      button: 'Plan your team’s workshop',
      credit,
    },

    'wgs-coach': {
      label: 'Working Genius coaching',
      title: `Working Genius Coach: One-to-One Coaching and Debriefs | ${name}`,
      description: 'A private Working Genius debrief and coaching for leaders: see your geniuses and frustrations, then lead and delegate around them. Virtual, any time zone.',
      serviceType: 'Working Genius coaching and leader debriefs',
      areaServedWide: true,
      eyebrow: 'Working Genius coaching',
      headline: 'Working Genius coaching and leader debriefs.',
      lead: 'Turn your assessment results into changes in how you lead. A private session on your geniuses, competencies, and frustrations, then your real calendar: what to keep, what to hand off, and how to staff around the work that drains you.',
      answer: 'A Working Genius coach helps you turn your assessment results into changes in how you lead. In a private session, we walk through your two geniuses, two competencies, and two frustrations. Then we work on your real calendar: what to keep, what to hand off, and how to staff around the work that drains you. Sessions are by video in any time zone.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'Who it’s for',
          cards: [
            { name: 'Owners and executives', body: 'Busy all day, drained by evening, and the important work still waiting.' },
            { name: 'New leaders', body: 'Promoted for doing the work, and now leading others who do it.' },
            { name: 'Leaders heading toward burnout', body: 'Strong performers whose strengths are being spent on their frustrations.' },
          ],
        },
        {
          heading: 'What happens in a session',
          steps: [
            { name: 'Before', body: 'You take the official Working Genius assessment online. We can set it up for you.' },
            { name: 'The debrief', body: 'What your geniuses, competencies, and frustrations mean in practice, and where your time goes.' },
            { name: 'Your calendar', body: 'We look at a real week and mark what to keep, delegate, redesign, or drop.' },
            { name: 'Next steps', body: 'A few specific changes, who could own the work you hand off, and optional follow-up sessions.' },
          ],
        },
        {
          heading: 'Why work with us',
          cards: [
            { name: 'A certified firm', body: 'Maple Creek Advisors is Working Genius certified, with Greg Snyder, a Certified Working Genius Facilitator.' },
            { name: 'Coaching, not just a report', body: 'Josh Muller built and sold his own company and coaches owners. Matt LaFleur, an experienced CFO and leader, ties changes to your numbers.' },
            { name: 'Virtual, any time zone', body: 'Sessions by video wherever you are, or in person when we’re already with your team.' },
          ],
        },
        {
          heading: 'Ready to bring it to your team?',
          paras: ['After a debrief, many leaders bring the whole team in, with a team workshop, a leadership retreat session, or a virtual workshop.'],
          links: [
            { key: 'wgs-team-workshop', text: 'Team workshops' },
            { key: 'wgs-leadership-retreats', text: 'Leadership retreats' },
            { key: 'wgs-virtual-workshops', text: 'Virtual workshops' },
          ],
        },
      ],
      proof: { ...proof, quotes: [workshopQuote] },
      leads: ['greg', 'josh', 'matt'],
      faq: [
        { q: 'What is a Working Genius coach?', a: 'A Working Genius coach helps you apply your assessment results to your real work: what to keep, what to hand off, and how to lead around your frustrations. Maple Creek Advisors is Working Genius certified, and our team includes a Certified Working Genius Facilitator.' },
        { q: 'Do I need to take the assessment first?', a: 'Yes. Take the official assessment before your session so we can work from your actual results. It takes a few minutes online.' },
        { q: 'Is coaching virtual?', a: 'Yes. Sessions run by video in any time zone, or in person when we’re already with your team.' },
        { q: 'How is coaching different from a team workshop?', a: 'Coaching is private and focused on one leader’s role and calendar. A team workshop maps the whole team and changes how work moves between people.' },
        { q: 'Can my team join later?', a: 'Yes. Many leaders start with a debrief and then bring Working Genius to their team in a workshop or retreat session.' },
      ],
      button: 'Book a 20-minute intro call',
      credit,
    },

    'wgs-cost': {
      label: 'Working Genius pricing',
      title: `How Much Does a Working Genius Workshop Cost? | ${name}`,
      description: 'Working Genius pricing in plain terms: the assessment, public workshops, team workshops, keynotes, and retreats, plus what drives the cost and how travel works.',
      serviceType: 'Working Genius workshops, keynotes, retreats, and coaching',
      areaServedWide: true,
      eyebrow: 'Working Genius pricing',
      headline: 'How much does a Working Genius workshop cost?',
      lead: 'What each format costs, what drives the price, and how travel works. We confirm everything in writing before you book.',
      answer: 'Public Working Genius workshops are priced and announced with each workshop, and the ticket includes the Working Genius assessment and report. Team workshops, keynotes, retreats, and coaching are quoted up front based on group size, length, format, and travel. Free lunch-and-learns are available for chambers and peer groups.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'Working Genius pricing at a glance',
          table: {
            columns: ['Format', 'Who it’s for', 'Price', 'Included'],
            rows: [
              ['Working Genius assessment (official, from The Table Group)', 'Everyone who attends', 'Included in our public workshop; quoted with team sessions', 'Your personal report'],
              ['Public workshop', 'Owners and leaders, open enrollment', 'Announced with each workshop', 'Your assessment and report, the session, breakfast and refreshments'],
              ['Lunch-and-learn', 'Chambers, BNI chapters, associations, peer groups', 'Free', 'A first look at the model, not a full workshop'],
              ['Keynote or conference session', 'Associations, annual meetings, company events', 'Quoted up front, plus travel at cost', 'An interactive session, with attendee assessments available'],
              ['Team workshop', 'Intact teams, departments, leadership teams', 'Quoted up front', 'Assessments, team map, working session, commitments'],
              ['Leadership retreat session', 'Executive and leadership teams', 'Quoted up front, plus travel at cost', 'Pre-work, team map, retreat facilitation, a plan to carry home'],
              ['One-to-one coaching and debriefs', 'Individual leaders', 'Quoted up front', 'A private debrief and coaching on your results'],
            ],
          },
        },
        {
          heading: 'What drives the cost',
          list: [
            'Group size: assessments are per person, and bigger groups need more facilitation time.',
            'Length and format: a keynote, a half-day workshop, and a series of sessions are different amounts of work.',
            'Depth of preparation: interviews, a custom team map, and role-by-role application take more time.',
            'In person or live online: virtual sessions have no travel.',
            'Travel: we come to you anywhere, and travel is quoted at cost, up front.',
            'Follow-up: an optional follow-up session or coaching after the workshop.',
          ],
        },
        {
          heading: 'Ways to keep the cost down',
          list: [
            'Combine sessions on one trip, such as a keynote and a leadership team session.',
            'Go virtual for distributed teams.',
            'Start with a public workshop for one or two leaders before bringing it to the whole team.',
          ],
        },
      ],
      featured: { heading: 'How travel works', body: 'We are based in Northeast Ohio and we come to you. Recent work includes a 90-minute general session for about 250 practices at the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida, and a workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company. Travel and lodging are billed at cost and shown in the quote before you book.', link: { key: 'caseStudies', text: 'Read our case studies' } },
      leads: ['greg', 'matt', 'josh'],
      faq: [
        { q: 'Is the Working Genius assessment included?', a: 'Yes. The official assessment is included in our public workshop, and we include it in the quote for team sessions.' },
        { q: 'How much does a Working Genius keynote cost?', a: 'Keynote fees depend on the event host, location, venue, group size, format, and follow-up. Travel is quoted at cost. We agree on scope and fees before anything is scheduled.' },
        { q: 'How much does a Working Genius team workshop cost?', a: 'It depends on group size, length, format, and travel. We quote a fixed price up front, after a 20-minute call.' },
        { q: 'Is travel included?', a: 'Travel and lodging are billed at cost and shown in the quote before you book.' },
        { q: 'Do you offer free sessions?', a: 'Yes. We offer free lunch-and-learns for chambers of commerce, BNI chapters, business associations, and peer groups: a short first look at the model, not a full workshop.' },
      ],
      button: 'Get a quote in one call',
      credit,
    },

    'wgs-physician-practices': {
      label: 'Working Genius for physician practices',
      title: `Working Genius for Physician Practices | ${name}`,
      description: 'Working Genius keynotes and team workshops for physician-owners and practice teams of concierge, direct primary care, and hybrid practices. In person or online.',
      serviceType: 'Working Genius for physician practices',
      areaServedWide: true,
      eyebrow: 'Physician practices and healthcare teams',
      headline: 'Put every person in your practice on the work that gives them energy.',
      lead: 'Working Genius keynotes and team workshops for physician-owners, practice managers, and practice teams. Find where work stalls between the front desk, clinical care, and the business side, and who should own what.',
      answer: 'Maple Creek Advisors brings The 6 Types of Working Genius to physician-owners and practice teams of concierge, direct primary care, and hybrid practices. We presented a 90-minute general session to physician-owners at the Private Physicians Alliance 2026 Annual Meeting, and we lead team workshops for practices in person or live online.',
      credential,
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'Where work stalls in a practice',
          cards: [
            { name: 'Ideas without follow-through', body: 'New services, membership changes, and better patient experiences get discussed and never land.' },
            { name: 'Decisions that wait on the physician', body: 'The owner becomes the bottleneck for questions others could answer.' },
            { name: 'Good people on the wrong work', body: 'Strong team members burn out on tasks that drain them, and turnover follows.' },
          ],
        },
        {
          heading: 'What we offer practices',
          list: [
            'Keynotes and general sessions for physician groups, alliances, and annual meetings',
            'Team workshops for a practice, in person or live online',
            'One-to-one debriefs for physician-owners and practice managers',
            'Working Genius alongside coaching, financial clarity, and leadership development for practice owners',
          ],
        },
      ],
      featured: { heading: 'A recent session for physician-owners', body: ppa, link: { key: 'cs-private-physicians-alliance', text: 'Read the case study' } },
      proof: { ...proof, quotes: [keynoteQuote] },
      leads: ['greg', 'matt'],
      faq: [
        { q: 'Is Working Genius useful for a small practice?', a: 'Yes. Small teams feel stalled work and burnout the fastest, because each person carries more of the load.' },
        { q: 'Do you work with practices outside Ohio?', a: 'Yes. We work with practices anywhere, in person or live online.' },
        { q: 'Do you help with clinical care, billing, or compliance?', a: 'No. We focus on the team, the owner’s leadership, and the business side of the practice.' },
        { q: 'Can you speak at our physician group or annual meeting?', a: 'Yes. We presented to physician-owners at the Private Physicians Alliance 2026 Annual Meeting and tailor sessions to physician audiences.' },
        { q: 'How much does it cost?', a: 'Fees depend on the format, location, venue, and group size. We agree on scope and fees before anything is scheduled.' },
      ],
      button: 'Talk about your practice',
      credit,
    },
  };
}
