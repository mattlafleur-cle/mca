// Copy for the booking pages: /book-with-josh/ (Josh Muller's Cal.com links, account set up by Matt on 2026-11-29)
// and /book-with-matt/ (copied from Josh's on 2026-11-30; Matt's links are placeholders until he sends them, and the
// page stays hidden and unindexed until then). An empty `url` shows a disabled "Not open yet" button.
// Availability is entered by hand in Cal.com (it does not read Josh's Google calendar). Plain links only: no
// Cal.com embed script, so the site loads no third-party code. Booking type links must match the Cal.com slugs.

export default function bookingContent(site) {
  const name = site.siteName;
  const base = 'https://cal.com/coachjoshmuller';
  return {
    bookJosh: {
      person: 'josh',
      title: `Book Time with Josh Muller | ${name}`,
      description: 'Book a discovery session, a coaching session, coffee, or a 30-minute call with Josh Muller, business coach and EOS Implementer at Maple Creek Advisors.',
      eyebrow: 'Book with Josh',
      headline: 'Book time with Josh Muller.',
      lead: 'Pick the kind of time you need and choose an open time. You get a confirmation email with a calendar invite, and you can reschedule or cancel from that email.',
      cardsHeading: 'Choose a booking',
      button: 'See open times',
      types: [
        { name: 'Discovery Session', length: '2 hours', line: 'For owners exploring coaching with Josh: where you are, where you want to go, and whether coaching is the right next step.', url: `${base}/discovery-session` },
        { name: 'Coaching Session', length: '2 hours', line: 'For current coaching clients. Book your next session.', url: `${base}/coaching-session` },
        { name: 'Coffee with Josh', length: '1 hour', line: 'An unhurried hour over coffee to get to know each other and talk about your business.', url: `${base}/coffee` },
        { name: '30-Minute Call', length: '30 minutes', line: 'A short call for a quick question, a check-in, or a next step.', url: `${base}/30-minute-call` },
      ],
      notes: [
        'Times are shown in your own time zone.',
        'Two-hour sessions can be by video or in person; you choose when you book. Video links come in your confirmation.',
      ],
      fallback: 'Don’t see a time that works?',
      fallbackLink: 'Email us',
      fallbackSubject: 'Booking time with Josh',
      personLine: 'Business coach and EOS Implementer who built and sold his own company.',
      aboutLink: 'More about Josh',
    },

    bookMatt: {
      person: 'matt',
      title: `Book Time with Matt LaFleur | ${name}`,
      description: 'Book a discovery session, a working session, or a 30-minute call with Matt LaFleur, an experienced CFO and leader at Maple Creek Advisors.',
      eyebrow: 'Book with Matt',
      headline: 'Book time with Matt LaFleur.',
      lead: 'Pick the kind of time you need and choose an open time. You get a confirmation email with a calendar invite, and you can reschedule or cancel from that email.',
      cardsHeading: 'Choose a booking',
      button: 'See open times',
      pendingButton: 'Not open yet',
      // PLACEHOLDERS: Matt will send the real booking links, lengths, and names. Leave url empty until then.
      types: [
        { name: 'Discovery Session', length: '[Length]', line: 'For owners exploring working with Matt: your numbers, your goals, and whether fractional CFO support is the right next step.', url: '' },
        { name: 'Working Session', length: '[Length]', line: 'For current clients. Book your next session.', url: '' },
        { name: '30-Minute Call', length: '30 minutes', line: 'A short call for a quick question, a check-in, or a next step.', url: '' },
      ],
      notes: [
        'Times are shown in your own time zone.',
        'Video links come in your confirmation.',
      ],
      fallback: 'Don’t see a time that works?',
      fallbackLink: 'Email us',
      fallbackSubject: 'Booking time with Matt',
      personLine: 'Experienced CFO and leader who helps owners get clear on their numbers and make decisions with confidence.',
      aboutLink: 'More about Matt',
    },
  };
}
