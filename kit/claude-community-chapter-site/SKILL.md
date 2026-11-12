---
name: claude-community-chapter-site
description: Build a small, secure, community-run website for a Claude Community chapter in your city with Claude Code. Static Hugo site, no tracking, accessible, bilingual if needed, with the trademark, privacy and legal notice rules a volunteer chapter has to follow. Use when a Claude Community Ambassador wants a website for their city or asks to "build our chapter site".
---

# A website for your Claude Community chapter

Written by Linda Mohamed, Claude Community Ambassador, from the build of
claudecommunity.at. Share it freely. It contains no one's personal details
and none should be added to it.

The result is a static site that a volunteer can run for years without
paying for anything, without a cookie banner, and without a server to keep
patched.

## Step 1: ask before building

Ask the Ambassador, with options where possible. Never guess these.

1. City and country. The country decides the legal notice (Step 7).
2. Languages. One, or English plus the local language.
3. The organiser's name as it should appear, and whether they act as a
   private person, a sole trader, a company or an association. This also
   decides the legal notice.
4. Contact: which email address goes on the site. Recommend a separate
   address for the community, not a personal or work inbox.
5. Domain, and where it is registered.
6. Event links: the chapter's Luma calendar if there is one, otherwise the
   global calendar `https://luma.com/claudecommunity`. A Sessionize call for
   speakers if there is one.
7. Whether they want the official city plates on the site (Step 5).

Everything the site says about the organiser comes from their answers.
Nothing is copied from another chapter's site, including this one.

## Step 2: the stack

- Hugo Extended, the current stable release, pinned to one exact version in
  the Makefile and in every workflow. No theme, no Hugo modules, no npm.
- Custom layouts in `layouts/`, one stylesheet in `assets/css/`, a few small
  scripts in `assets/js/` with no libraries.
- Copy in the front matter of `content/<lang>/*.md`, so the templates stay
  the same for every language.
- Fonts self-hosted as WOFF2 with their licence file. Never load fonts,
  scripts or styles from a third-party CDN: every request to another server
  sends the visitor's IP address there.
- Hosting on GitHub Pages, deployed by GitHub Actions. HTTPS enforced.

## Step 3: what goes on the site

Keep it to what a visitor needs. A start page that does not need much
scrolling, and real pages in the header navigation:

- **Start page:** the city, one sentence on what the chapter is, the next
  meetup or the calendar, three ways to take part (attend, speak, host),
  the organiser in short, contact.
- **About:** what the Claude Community is, quoted from Anthropic's own pages
  with links: `https://claude.com/community` and
  `https://claude.com/community/ambassadors`.
- **Formats:** the event formats the chapter runs.
- **Host:** how a meetup is prepared, who does what, and the agenda.
- **Speak:** how to submit a talk, the talk lengths, the languages.
- **Legal notice and privacy**, linked in the footer of every page.

Rules for the copy:

- Every factual sentence has a public source. Keep a table of claims and
  sources in the README.
- No invented dates, numbers, names or quotes. If something is not known
  yet, write a line starting with `TODO` and let the build block the deploy
  (Step 9).
- Short declarative sentences. No marketing adjectives.

## Step 4: the relationship to Anthropic

Anthropic's trademark guidelines apply:
`https://www.anthropic.com/legal/trademark-guidelines`.

- The site says it is community-run and, in the footer of every page:
  "This is not a website of Anthropic."
- Never "official", "endorsed by", "supported by" or "in partnership with
  Anthropic", unless the Ambassador's agreement with Anthropic says that
  exact wording is allowed. Ask them to check it.
- Do not draw, trace or imitate the Claude logo or the Anthropic logo. Do
  not make icons that look like them.
- The domain and the site name describe the community and the city, for
  example "Claude Community <City>". They do not suggest the site is
  Anthropic's.
- Hosts and partners do not make their own graphics with the Claude name or
  logo. Say so in the host guide.

## Step 5: images and icons

- The official city plates that Ambassadors receive may be used whole. Only
  resize them. Never crop them, recolour them, cut icons out of them or
  place text over them.
- Offer a switch (`brand_plates = false`) that replaces the plates with
  plain text, in case the Ambassador is not sure yet.
- Icons: draw simple line icons for the site itself, as inline SVG in one
  partial, with `stroke="currentColor"` so they work in light and dark mode,
  and `aria-hidden="true"`.
- Photos: only of people who agreed. Convert to sRGB, write WebP plus a JPEG
  fallback in two or three sizes, and strip all metadata (location, camera,
  editing history) with `exiftool -all=`.

## Step 6: privacy

The goal is a site that needs no cookie banner.

- No analytics, no tracking pixels, no embedded videos, maps or social
  widgets. Link to them instead.
- Links to other sites open in a new tab with `rel="noopener"`, and say so
  to screen readers.
- `localStorage` only for something the visitor asked for, such as a light
  or dark choice. In the EU this is "strictly necessary" storage and needs
  no consent; name it in the privacy page anyway.
- Anything that sets a cookie or sends data to another service (a voting
  feature, a form) works only after the visitor agreed, and does nothing
  before that.
- The privacy page covers, in the site's languages: who is responsible and
  how to reach them, the hosting (GitHub Pages processes IP addresses in its
  logs), email contact, every link to another service the visitor may follow
  (Luma, Sessionize, a booking page), storage in the browser, the visitor's
  rights under the GDPR and the national data protection authority.

## Step 7: the legal notice

Which legal notice a site needs depends on the country, and on whether the
organiser acts privately or in business. Explain this to the Ambassador,
point to the official sources, and let them decide. Do not write their
address or registration details from memory, and do not copy another
site's legal notice. This section is guidance, not legal advice.

**Austria.** Every website is a medium under the Media Act.

- § 25 MedienG, disclosure: name of the owner (Medieninhaber), place of
  residence or registered seat, and the business purpose if there is one.
  A site that goes beyond presenting the owner, such as a community event
  site, also states its basic direction (Blattlinie), for example
  "Information about Claude Community meetups in <City>".
- § 5 ECG applies on top if the site is part of an economic activity, for
  example run by a sole trader or a company: full postal address, email,
  register number, supervisory authority, chamber membership, applicable
  trade law and VAT number where these exist.
- Sole traders follow § 63 GewO; registered companies also § 14 UGB; an
  association gives its ZVR number.
- The WKO publishes brochures with examples for each case. Use the current
  one.

**Germany.**

- § 5 DDG for services offered in business: name, postal address, quick
  electronic contact, and register and VAT details where they exist.
- § 18 MStV for sites that are not purely personal or family sites: name and
  address. Sites with journalistic content name a responsible person. Check
  the current text of the Medienstaatsvertrag, it is amended often.

**Elsewhere in the EU.** Article 5 of the e-Commerce Directive (2000/31/EC)
sets the minimum for services offered in business. Check the national law,
and the national rules for associations if the chapter is one.

**Outside the EU.** There may be no legal notice duty, but the site still
names who runs it and how to reach them.

In every case:

- Publish only what the law requires. If a home address would have to be
  published, tell the Ambassador before writing it and let them choose,
  for example a business address.
- The EU online dispute resolution platform was shut down on 20 July 2025.
  Do not link to it.
- Until the Ambassador has confirmed every line, the legal notice carries a
  `TODO`, and the deploy is blocked.

## Step 8: security

- GitHub Actions: every action pinned to a full commit SHA with the version
  in a comment, `permissions: {}` at the top of each workflow and only what
  a job needs on the job, `persist-credentials: false` on checkout.
- Audit the workflows with zizmor and fix every finding.
- Scan for secrets with gitleaks, in the history and in the working tree.
- Dependabot for GitHub Actions, weekly, with a cooldown of seven days, so
  a freshly published release is not pulled in on its first day.
- Subresource integrity on every stylesheet and script (Hugo `fingerprint`).
- Goldmark with `unsafe = false`: no raw HTML from markdown.
- No secrets in the repository. If a feature needs one (an API, a voting
  service), it lives in the service's own secret store.
- The local dev server binds to 127.0.0.1.

## Step 9: standards and checks

- Accessibility to WCAG 2.2 AA: a skip link, visible focus, colour contrast
  of at least 4.5:1, alt text on every image, `lang` on every page, no
  information in colour alone, `prefers-reduced-motion` respected.
- Works at 320 px wide with no sideways scrolling, and uses the width of
  large screens.
- Light and dark mode from the system setting, with an optional switch.
- Every page has a title, a description, a canonical URL, Open Graph tags
  and, if there are two languages, `hreflang` links between the versions.
- A sitemap and a robots.txt.

Make targets that run before every deploy:

- `make check`: build with `--gc --minify`, fail on any warning, then check
  that every internal link and anchor resolves.
- `make placeholders`: fail while any built page shows `TODO`.
- `make audit` and `make secrets`.
- `make preflight`: all of the above.

The deploy workflow runs `make check` and `make placeholders` before it
publishes.

## Step 10: hand over

- A README that explains how to run, change and deploy the site, where every
  fact comes from, and what is still a placeholder.
- A CHANGELOG with one entry per version.
- A list for the Ambassador of what only they can do: the legal notice
  details, the DNS records, the GitHub Pages setting, the domain's HTTPS.

## Never

- Personal details of anyone other than the organiser, and of the organiser
  only what they chose to publish.
- Analytics, trackers, third-party fonts or embeds.
- "Official" or any other wording that implies Anthropic runs or endorses
  the site.
- A cropped, recoloured or redrawn plate or logo.
- A legal notice copied from another site.
- A deploy while a `TODO` is visible.
