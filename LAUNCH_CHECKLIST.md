# Launch checklist

Nothing on this list has been signed off. Since 2026-09-29 the review site is live at https://maplecreekadvisors.com (at Matt's direction), and it stays unindexed until the remaining items are checked. Each item notes where the setting lives.

## Name and relationship

- [x] **Displayed name.** "Maple Creek Advisors," matching the domain (Matt, 2026-09-29).
- [ ] **Legal name.** Check availability with the Ohio Secretary of State and for trademark conflicts. Setting: `siteName` in `site.config.mjs`, then run `npm run og-image`.
- [ ] **Combination status.** Confirm the combination is effective before the site goes public. The copy describes the practice as it would exist at launch, but it does not say a transaction has closed.
- [x] **Relationship wording.** Approve the About page "Why the two of us" section and the Home page integrated section. Copy: `about.together` and `home.integrated*` in `src/content.mjs`. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [ ] **Footer copyright line.** It shows the working name. Confirm it matches the legal or registered trade name.

## Services and claims

- [x] **Service menu and scope.** Approve all four services and their "Work can include" lists. Copy: `services.sections` in `src/content.mjs`. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **Scope exclusion line.** Services says "Tax preparation and attest services (audits, reviews, and compilations) are not part of this service menu." Confirm this is accurate for the new practice, or remove or revise it. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **CPA title in a non-CPA firm's marketing.** Resolved 2026-09-29: Matt's name appears without the CPA suffix, his bio keeps the license as an individual fact, and every page footer says "Maple Creek Advisors is not a registered CPA firm and does not provide attest services." The site never uses "accountant" or "auditor" to describe the practice (see Ohio R.C. 4701.14(C) and (G)). Setting: `footerNote` in `site.config.mjs`.
- [x] **"Fractional CFO."** Used as a service category only. Confirm the founders are comfortable with the term. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [ ] **No prices.** None are published. Decide whether that stays the case.

## People

- [x] **Josh's bio.** Verify titles, chronology (built and sold a construction company), current programs, and the BUILD description. Setting: `founders` in `site.config.mjs`. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **Matt's bio.** Verify "CPA licensed in Ohio and California" and "more than 14 years of experience" (updated by Matt 2026-10-02), and approve the wording. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **Photos.** Founder portraits added 2026-10-02 from photos Matt supplied. Josh's professional headshot replaced the cropped family photo on 2026-11-30.

## BUILD

- [x] **BUILD destination.** Every external BUILD link points to https://buildowners.com/ (Matt, 2026-10-02; earlier it pointed to maplecreekcoaching.com/build/). Setting: `build` in `site.config.mjs` (`showPage: false` removes the page). Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **BUILD description.** Approve the wording. It says BUILD is associated with Josh's work, separate from advisory engagements, and not a required step. It does not describe BUILD's legal structure, fees, or event schedule. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).

- [ ] **BUILD gatherings list.** The BUILD page lists breakfast (Akron, Independence; Avon or Westlake and Medina starting in 2027), lunch (Akron; Parma starting in 2027), and happy hour (Akron, Norton / Cuyahoga Falls), from the BUILD plan dated 2026-10-02 and the 2027 rooms added 2026-11-25, with format descriptions from buildowners.com. Keep the method, Toolbox count, and format descriptions in step with buildowners.com. Keep `build.gatherings` in `site.config.mjs` current as locations change.

## Contact

- [x] **Shared inbox.** Every page now uses hello@maplecreekadvisors.com (Matt, 2026-10-12). Setting: `contact.recipients` in `site.config.mjs`. Send a test message to confirm it reaches both Josh and Matt.
- [ ] **Test the contact path end to end.** Send a message from a phone and a desktop email client and confirm both founders receive it.
- [ ] **Response time.** None is promised. Add `contact.responseTime` only if the founders commit to one.
- [x] **Booking link.** https://cal.com/mattlafleur/20-minute-intro-call-with-maple-creek-advisors (20-minute intro call on Matt's Cal.com, replacing Fantastical on 2026-11-30; first set 2026-09-29). Every primary button now says "Schedule a conversation" and opens it; email stays on the Contact page as a backup. If the meeting length changes in Cal.com, update `bookingLength` in `site.config.mjs`.
- [ ] **Address and phone.** None are shown. Decide whether either should appear.

## Domain, indexing, and hosting

- [x] **Domain.** maplecreekadvisors.com, chosen by Matt on 2026-09-29 and set as `canonicalDomain`.
- [ ] **Hosting.** Currently GitHub Pages from Matt's public `mca` repository. Confirm this is the long-term home, whether the repository should stay public, and whether review should sit behind a login (Cloudflare Pages with Access).
- [x] **DNS and HTTPS.** Hostinger records point to GitHub Pages, the site loads at https://maplecreekadvisors.com, and Enforce HTTPS is on (confirmed 2026-09-29).
- [x] **Josh has seen it.** The review site is reachable by anyone with the link. Confirm Josh is comfortable with that before it is shared beyond the two of you. Approved: Josh greenlit the full site on 2026-09-29 (reported by Matt).
- [x] **Link preview image.** `src/assets/og-image.png` exists. Regenerate after any name change.
- [x] **Indexing.** Turned on 2026-10-02. Submit `https://maplecreekadvisors.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] **Google Search Console.** Add maplecreekadvisors.com as a Domain property, verify it with the TXT record in Hostinger, and submit the sitemap.
- [ ] **Bing Webmaster Tools.** Import the site from Google Search Console.
- [ ] **Google Business Profile.** Set up the Cuyahoga Falls office, and Elyria if it is staffed. Then add street addresses and a phone number to `site.config.mjs` so the site and the profile match exactly.
- [ ] **Links from your other sites.** Link to maplecreekadvisors.com from Maple Creek Coaching, Forest City CPA, and buildowners.com.
- [ ] **Analytics and privacy.** None are included. If added, document the data flow, consent requirements, and a privacy page that describes the actual handling.
- [ ] **Fonts.** Decide whether to keep Google Fonts or self-host (see README).

## Final review

- [ ] Review every page on a phone and a desktop.
- [ ] Click every "Schedule a conversation" button and every link.
- [ ] Read all copy once more against the actual launch state.
- [ ] Run `npm run check` and `npm run screenshots` on the final build.
