// Working Genius service pages under /working-genius/ (keynote speaker, leadership retreats, virtual workshops,
// physician practices). Drafted 2026-12-06 at Matt's direction to target searches from buyers (SEO and AI answers).
// Facts only from what Matt has confirmed: the Private Physicians Alliance keynote (named with permission), team
// workshops in Ohio and Texas including a Fortune 500 company (July 2025), the survey figures and anonymous quotes,
// travel quoted at cost, free lunch-and-learns, fees that depend on host, location, venue, and group size.
// The Aruba retreat (December 8, 2026) is left out until it has happened. No prices, no promised outcomes.

export const wgServiceSlugs = ['keynote-speaker', 'leadership-retreats', 'virtual-workshops', 'physician-practices'];

export default function wgServicesContent(site) {
  const name = site.siteName;
  const credit = 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.';
  const credential = 'Maple Creek Advisors is Working Genius certified. Sessions are led by Greg Snyder, a Certified Working Genius Facilitator, with Matt LaFleur and Josh Muller.';
  const proof = {
    heading: 'What attendees tell us',
    lead: 'At our two most recent events, nearly 90% of participants rated their session 5 out of 5 for usefulness (4.9 out of 5 average; 100% rated it a 4 or 5), from anonymous post-session surveys.',
  };
  const keynoteQuote = { text: 'It was so insightful to see where we had overlap and gaps. It will help us in our search as we hire for fit and areas where we need different strengths.', source: 'A recent keynote attendee, anonymous post-session survey' };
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
          heading: 'What is included',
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
        { q: 'Do you speak outside Ohio?', a: 'Yes. We are based in Northeast Ohio and speak in person across the United States and internationally, including the Private Physicians Alliance 2026 Annual Meeting in St. Petersburg, Florida.' },
        { q: 'Can the keynote be virtual?', a: 'Yes. We deliver the same interactive session live online for virtual and hybrid events.' },
        { q: 'Who are the speakers?', a: 'Greg Snyder, a Certified Working Genius Facilitator; Matt LaFleur, a CPA and fractional CFO; and Josh Muller, a business coach and EOS Implementer. We match the speakers to your audience.' },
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
          heading: 'Why leadership teams choose us',
          cards: [
            { name: 'Certified and practical', body: 'Greg Snyder is a Certified Working Genius Facilitator, and the firm is Working Genius certified.' },
            { name: 'Tied to how you run', body: 'Josh Muller is an EOS Implementer, so the session connects to seats, priorities, and meetings.' },
            { name: 'Tied to your numbers', body: 'Matt LaFleur is a CPA and fractional CFO who connects team changes to the measures you track.' },
          ],
        },
        {
          heading: 'Where we can meet you',
          paras: ['At your office, a hotel, a resort, or your retreat venue, in the United States or internationally. Travel is quoted at cost, up front. For remote or hybrid leadership teams, we run the same session live online.'],
        },
      ],
      featured: { heading: 'Recent work with senior teams', body: 'In July 2025, Maple Creek Advisors and No Alumni led a Working Genius workshop for two high-level teams at the Texas headquarters of Rush Enterprises, a Fortune 500 company. The teams told us it was the best training workshop they had ever had.', link: { key: 'cs-rush-enterprises', text: 'Read the case study' } },
      proof: { ...proof, quotes: [workshopQuote] },
      leads: ['greg', 'josh', 'matt'],
      faq: [
        { q: 'How long is a Working Genius retreat session?', a: 'We design the length around your retreat agenda and goals. We agree on the format on a short planning call.' },
        { q: 'Do you travel to our retreat?', a: 'Yes. We come to your venue anywhere in the United States or internationally. Travel is quoted at cost, up front.' },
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
            'A team map that shows where your team has plenty of a genius, and where it is missing',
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
