// Holiday and New Year 2027 timing: the one place the seasonal dates and the promotion flag live.
// Every boundary is an absolute instant at midnight Eastern (America/New_York, EST is UTC-5 in winter).
// The same boundaries are written into the page as data attributes, and assets/site.js re-checks them in the
// browser, so a cached page or an open tab changes state on time even if the site has not rebuilt.
//
// States:
//   holiday    through 11:59:59 PM Eastern on December 31, 2026
//   newyear    from midnight Eastern on January 1, 2027 (all promotion text gone)
//   evergreen  from midnight Eastern on January 16, 2027 (home invitation retired, /welcome/ is an evergreen intro)

export const NEW_YEAR = '2027-01-01T00:00:00-05:00';
export const RETIRE = '2027-01-16T00:00:00-05:00';

// The prepay promotion and the client workshop gift. Off by default, pending Josh's approval.
// To turn it on: set `approved: true`, rebuild, and check /welcome/ before publishing. It never shows on or after
// `until` (midnight Eastern, January 1, 2027), whatever this flag says.
export const promotion = { approved: false, until: NEW_YEAR };

// One injectable clock. Tests and previews set MCA_NOW (any ISO time) for the build; browsers use their own
// clock, which tests replace with Playwright's page.clock. An unreadable time counts as after every boundary,
// so expired or unapproved offers stay hidden when the time is uncertain.
export function seasonNow(env = process.env) {
  const t = env.MCA_NOW ? Date.parse(env.MCA_NOW) : Date.now();
  return Number.isFinite(t) ? t : Infinity;
}

export function seasonState(now = seasonNow()) {
  if (now < Date.parse(NEW_YEAR)) return 'holiday';
  if (now < Date.parse(RETIRE)) return 'newyear';
  return 'evergreen';
}

export function promotionLive(now = seasonNow()) {
  return promotion.approved === true && now < Date.parse(promotion.until);
}
