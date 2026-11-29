// Copy for /book-with-josh/: links to Josh Muller's Cal.com booking pages (account set up by Matt on 2026-11-29).
// Availability is entered by hand in Cal.com (it does not read Josh's Google calendar). Plain links only: no
// Cal.com embed script, so the site loads no third-party code. Booking type links must match the Cal.com slugs.

export default function bookingContent(site) {
  const name = site.siteName;
  const base = 'https://cal.com/coachjoshmuller';
  return {
    bookJosh: {
      title: `Book Time with Josh Muller | ${name}`,
      description: 'Book a discovery session, a coaching session, or a 30-minute call with Josh Muller, business coach and EOS Implementer at Maple Creek Advisors.',
      eyebrow: 'Book with Josh',
      headline: 'Book time with Josh Muller.',
      lead: 'Pick the kind of time you need and choose an open time. You get a confirmation email with a calendar invite, and you can reschedule or cancel from that email.',
      cardsHeading: 'Choose a booking',
      button: 'See open times',
      types: [
        { name: 'Discovery Session', length: '2 hours', line: 'For owners exploring coaching with Josh: where you are, where you want to go, and whether coaching is the right next step.', url: `${base}/discovery-session` },
        { name: 'Coaching Session', length: '2 hours', line: 'For current coaching clients. Book your next session.', url: `${base}/coaching-session` },
        { name: '30-Minute Call', length: '30 minutes', line: 'A short call for a quick question, a check-in, or a next step.', url: `${base}/30-minute-call` },
      ],
      notes: [
        'Times are shown in your own time zone.',
        'Two-hour sessions can be by video or in person; you choose when you book. Video links come in your confirmation.',
      ],
      fallback: 'Do not see a time that works?',
      fallbackLink: 'Email us',
      fallbackSubject: 'Booking time with Josh',
      joshLine: 'Business coach and EOS Implementer who built and sold his own company.',
      aboutLink: 'More about Josh',
    },
  };
}
