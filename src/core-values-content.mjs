// Core values, mission, and vision page (/core-values/). Drafted 2026-12-10 at Matt's request.
// Facts from Matt: this is a core Maple Creek Advisors offering (not No Alumni); the format and steps come from
// Matt's bundles file (Dec 9, 2026): values lived versus aspired, behaviors, a mission and vision draft where wanted,
// half or full day, often day two of an offsite, on site anywhere or virtual. Aruba (December 2026) per Matt.
// No prices, no promised outcomes, client unnamed.
export default function coreValuesContent(site) {
  const name = site.siteName;
  return {
    coreValues: {
      label: 'Core values, mission, and vision',
      title: `Core Values, Mission, and Vision Workshops | ${name}`,
      description: 'Core values, mission, and vision sessions for leadership teams: values you live, behaviors people can see, and a mission and vision your team wrote.',
      serviceType: 'Core values, mission, and vision facilitation for leadership teams',
      areaServedWide: true,
      eyebrow: 'Core values, mission, and vision',
      headline: 'Name what your team stands for, and what it looks like on a Tuesday.',
      lead: 'A facilitated session for your leadership team. You leave with core values you actually live, the behaviors that show each one, and a mission and vision your team helped write.',
      answer: 'Maple Creek Advisors facilitates core values, mission, and vision sessions for leadership teams of owner-led businesses, practices, and nonprofits. We separate the values your team lives from the ones it aspires to, turn each value into behavior people can see, and draft a mission and vision together. Sessions run a half or full day, on site anywhere or live online, and often follow a Working Genius session as the second day of a leadership offsite.',
      dated: true,
      reviewedBy: ['matt'],
      sections: [
        {
          heading: 'Why it matters',
          paras: [
            'Most teams have values on a wall. Fewer can say what those values look like in a hard decision, a hire, or a meeting that goes sideways. Values that are not tied to behavior do not guide anyone.',
            'When the leadership team writes them together, the values become the team’s own. They become a tool for hiring, feedback, and decisions, not a poster.',
          ],
        },
        {
          heading: 'How a session runs',
          steps: [
            { name: 'Before', body: 'A planning call with the leader about the team, the company’s stage, and what is already written down.' },
            { name: 'Lived versus aspired', body: 'The team names the values it actually lives today and separates them from the ones it aspires to.' },
            { name: 'Behaviors', body: 'Each value is turned into specific behavior people can see, so it can guide hiring, feedback, and decisions.' },
            { name: 'Mission and vision', body: 'Where wanted, a first draft of a mission and vision your team helped write, plus a written recap afterward.' },
          ],
        },
        {
          heading: 'What your team leaves with',
          list: [
            'A first draft of your core values, in your team’s words',
            'The behaviors that show each value, and the ones that do not',
            'A clear line between the values you live and the ones you aspire to',
            'A mission and vision draft, where wanted',
            'A written recap and a follow-up with the leader',
          ],
        },
        {
          heading: 'Formats',
          cards: [
            { name: 'Half or full day', body: 'A focused session for your leadership team, at your office or a venue you choose.' },
            { name: 'Day two of an offsite', body: 'Working Genius on day one, then setting core values together on day two.' },
            { name: 'Live online', body: 'The same session for remote or hybrid leadership teams, in any time zone.' },
          ],
        },
        {
          heading: 'Pairs well with Working Genius',
          paras: ['Working Genius answers how each of us does our best work and where we stall. Core values answer what we stand for and what that looks like in behavior. Together they make a two-day leadership offsite your team carries home.'],
          links: [
            { key: 'wgs-leadership-retreats', text: 'The two-day team offsite' },
            { key: 'workingGenius', text: 'Working Genius workshops, keynotes, and coaching' },
          ],
        },
      ],
      featured: { heading: 'A recent offsite: Aruba', body: 'In December 2026 we spent two days on site, more than 12 hours together, at a leadership team retreat in Aruba for a growth-stage, world-class concierge medical care company. Day one was The 6 Types of Working Genius. Day two was setting core values together. The leaders left more aligned as a team and with a first draft of the core values for their company.', link: { key: 'cs-aruba-leadership-retreat', text: 'Read the case study' } },
      leads: ['josh', 'greg', 'matt'],
      faq: [
        { q: 'What is the difference between core values, mission, and vision?', a: 'Core values are what your team stands for and how it behaves. Mission is why the organization exists and who it serves. Vision is where it is going. We usually start with values, because they shape everything else.' },
        { q: 'How long does it take?', a: 'A half or full day for most leadership teams. We agree on the format on a short planning call.' },
        { q: 'Who should be in the room?', a: 'The leadership team, and anyone the owner wants to help write the values. Values a team writes together stick better than values handed down.' },
        { q: 'We already have values. Is this still useful?', a: 'Yes. We test the values you have against how the team actually behaves, keep what is true, and turn each one into behavior people can see.' },
        { q: 'Does this work for nonprofits and physician practices?', a: 'Yes. We work with owner-led businesses, physician practices, and nonprofits, and the steps are the same.' },
        { q: 'Does it fit teams that run on EOS?', a: 'Yes. Josh Muller is an EOS Implementer, so the work fits naturally with teams that run on EOS.' },
        { q: 'Do you travel?', a: 'Yes. We come to your office or venue anywhere in the United States or internationally, with travel quoted at cost, or run the session live online.' },
        { q: 'How much does it cost?', a: 'Fees depend on the format, length, location, and group size. We agree on scope and fees before anything is scheduled.' },
      ],
      button: 'Plan a core values session',
      secondary: { key: 'workingGenius', text: 'Working Genius' },
      also: [
        { key: 'wgs-leadership-retreats', text: 'Working Genius leadership retreats' },
        { key: 'workingGenius', text: 'Working Genius' },
        { key: 'caseStudies', text: 'Case studies' },
      ],
    },
  };
}
