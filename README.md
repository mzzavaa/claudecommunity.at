# claudecommunity.at

Website of **Claude Community Austria**, starting with the Vienna chapter. It is community-run and organized by Linda Mohamed. English at `/`, German at `/de/`.

The site introduces the Claude Community and its event formats and shows where meetups are published (Luma). It introduces the organizer and asks for locations to host meetups, speakers and workshops.

Hugo Extended 0.169.0, custom layouts in this repo, no theme, no Hugo modules, no npm. The only JavaScript is a small mobile menu toggle.

## Make targets

Run `make` to list them.

| Target | What it does |
|---|---|
| `make dev` | Dev server with live reload on the first free port at or above 1314, bound to 127.0.0.1. Drafts included. Renders in memory, so `public/` keeps the last production build. For phone testing on your LAN: `make dev BIND=0.0.0.0`. Sends `Cache-Control: no-store` (`[server]` in `hugo.toml`), so the browser never shows a page from before a change |
| `make build` | Production build into `public/` (`hugo --gc --minify --cleanDestinationDir`) |
| `make check` | Production build that fails on any Hugo warning, deprecation or error, then `make linkcheck` |
| `make linkcheck` | `scripts/linkcheck.py`: every internal `href`, `src`, `srcset` and OG image in `public/` must resolve to a file, and every `#fragment` to an element id |
| `make assets` | Regenerates the Vienna plates with the city-community-assets skill and writes the web versions (see "Brand assets") |
| `make neutral-assets` | Regenerates the neutral Open Graph image and Apple touch icon in `static/images/neutral/` (used when `brand_plates = false`) |
| `make kit` | Rebuilds `kit/claude-community-chapter-site.zip` from the skill folder, reproducibly. `make check` fails while the zip does not match the skill |
| `make placeholders` | Fails if a built page in `public/` still shows a `TODO` line. The deploy workflow runs it, so the open Impressum lines cannot go live |
| `make audit` | zizmor over `.github/workflows/` (online audits when `gh` is logged in) |
| `make secrets` | gitleaks over git history and the working tree |
| `make preflight` | `check` + `audit` + `secrets`. Run before every push |
| `make version` | Toolchain versions |
| `make clean` | Removes `public/`, `resources/_gen/`, `.hugo_build.lock` |

## How the content is organized

```
hugo.toml                  site config, languages, params (Luma switch, email, links)
content/en/_index.md       English start page: all section copy lives in the front matter
content/de/_index.md       German start page, same structure ("Sie" throughout)
content/en/about.md        About: the Claude Community, Austria, the full organizer profile   content/de/ueber-uns.md
content/en/formats.md      Formats with plates and sources                                  content/de/formate.md
content/en/speak.md        Speak at a meetup                                                content/de/vortragen.md
content/en/ambassador-kit.md  The Ambassador kit page                                       content/de/ambassador-kit.md
kit/claude-community-chapter-site/SKILL.md  the skill itself, served at /kit/ (zip: make kit)
content/en/imprint.md      Imprint (translation)      content/de/impressum.md     Impressum (original)
content/en/privacy.md      Privacy                    content/de/datenschutz.md   Datenschutz
content/en/prep-guide.md   Meetup preparation guide   content/de/vorbereitung.md  Leitfaden zur Meetup-Vorbereitung
content/en/claude-on-this-site.md  What Claude does on this site   content/de/claude-auf-dieser-seite.md
content/en/claude-models.md        The Claude model family         content/de/claude-modelle.md
i18n/en.toml, i18n/de.toml UI strings (navigation, footer)
layouts/                   baseof, home, page, 404, robots.txt, _partials/
assets/css/main.css        all styles (layout breakpoint 780px, menu button from 960px)
assets/js/nav.js           mobile menu toggle
static/images/brand/       Vienna plates for the web (generated, see below)
static/images/neutral/     neutral og image and touch icon (scripts/neutral-assets.py)
static/images/organizer/   organizer photo, linda-mohamed-{300,600,900}.{webp,jpg}
static/fonts/              Lora variable font (WOFF2) and its OFL license
static/CNAME               claudecommunity.at
assets-src/vienna/         the six 1080x1080 PNGs straight from the generator
scripts/                   linkcheck.py, brand-assets.sh, neutral-assets.py
```

Pages that are translations of each other share a `translationKey` in their front matter (`home`, `imprint`, `privacy`, `prep-guide`, `claude-on-this-site`, `claude-models`). Hugo uses it for the language switch in the header and for the `hreflang` alternates in the `<head>`.

To change copy, edit the front matter of the page. The start page (`content/<lang>/_index.md`) has one block per section: `hero`, `take_part` (attend, speak, host), `flow` (how a meetup comes together), `community`, `organizer` (only the labels) and `contact`. The prefilled email subjects and bodies are under `mail`.

The start page keeps nothing twice. It reads:

- the organizer profile from the About page (`organizer` in `about.md`, first three facts),
- the format names and plates from the Formats page (`formats.items` in `formats.md`),
- the evening bar from the prep guide agenda (`agenda.items`, each with `minutes`). Slot widths follow the minutes, with a minimum width so short slots stay readable.

The header links real pages, in this order: About, Formats, Host (the prep guide), Speak, Models, This site. The list is in `layouts/_partials/header.html`, the labels and paths in `i18n/`. The current page is marked with `aria-current="page"`. The menu button takes over from 1100 px down.

## Luma switch

All meetups are published on Luma, and registration happens there. Since 11.11.2026 the switch points at the global calendar (`https://luma.com/claudecommunity`) until the Vienna event page exists. Then paste the event or Vienna calendar URL instead. In `hugo.toml`:

```toml
[params]
  luma_url = ""
```

- Empty: the Meetups block shows "Luma calendar coming soon" (DE: "Luma-Kalender folgt in Kürze") and a "Notify me" mailto.
- Set, for example `luma_url = "https://luma.com/..."`: the same block shows "Registration is open on Luma" and a "Register on Luma" button (DE: "Auf Luma anmelden"), on both languages.

That one line is the only change needed.

## Community voting

`/vote/` (EN) and `/de/abstimmen/` (DE) let visitors vote on talks submitted on Sessionize. Shown are only the title and abstract, and only of talks whose speakers ticked a consent box. Sessionize has no public voting and its API returns only accepted sessions, so the data comes from the organizer's Sessionize export.

How it works:

- `data/sessions.json` holds the round: id, open or closed, and per session only id, title and abstract. `make sessions FILE=export.xlsx ROUND=2027-01` writes it from the export (`scripts/sessionize-import.py`). It keeps only rows where the consent column is ticked and drops every other column, speaker names included. `CLOSED=1` closes the round.
- Hugo publishes the same list at `/vote/sessions.json`. The Worker checks every vote against it.
- Nothing contacts the Worker and no cookie is set until the visitor clicks "Accept and vote". Then the page stores `cc_voter`, a random id (180 days), and one vote per talk is accepted for that id. Talks are shown in a random order per visit.
- The Worker (`worker/`, Cloudflare Workers + D1, no dependencies) stores round, session, a salted SHA-256 hash of the id and the time. No IP address.
- Limit: anyone can vote again from a private window or after removing the cookie. Good enough to see what people want to hear, not for anything that must be exact. The page says that the organizer puts the program together.
- `params.vote_api` is the switch. Empty: the page says voting opens soon, the Datenschutz/Privacy voting section and the footer cookie note are hidden (`layouts/_shortcodes/voting.html`). Set: all of it appears, including a TODO line on the privacy pages that blocks the deploy until the Cloudflare DPA is accepted.

Consent checkbox on Sessionize (Call for Speakers form, add a required or optional checkbox field):

> EN: Show my session title and abstract, without my name, on claudecommunity.at for community voting.
> DE: Titel und Kurzbeschreibung meines Beitrags, ohne meinen Namen, auf claudecommunity.at zur Abstimmung zeigen.

The importer finds the column by the words "community voting" (`--consent-column` to change).

Going live with voting (Linda's Cloudflare account):

1. `cd worker && npx wrangler@4.154.0 login`
2. `npx wrangler@4.154.0 d1 create claudecommunity-votes` and paste the printed id into `worker/wrangler.toml`
3. `npx wrangler@4.154.0 d1 execute claudecommunity-votes --remote --file=schema.sql`
4. `npx wrangler@4.154.0 secret put VOTER_SALT` (a long random string, e.g. `openssl rand -hex 32`)
5. `npx wrangler@4.154.0 deploy`, then set `vote_api` in `hugo.toml` to the printed `https://claudecommunity-votes.<account>.workers.dev` URL
6. Accept Cloudflare's DPA in the dashboard, remove the TODO line from both privacy pages, import the sessions, deploy the site

After a round: `make sessions ... CLOSED=1`, and delete the round's votes within six months (`npx wrangler@4.154.0 d1 execute claudecommunity-votes --remote --command "DELETE FROM votes WHERE round = '2027-01'"`), as the privacy page says.

## The Claude pages

`/claude-on-this-site/` (DE `/de/claude-auf-dieser-seite/`) says how the work is done, which model did it (counted from the `Co-Authored-By` line of every commit: use the model that is really running), what Linda does and what runs regularly. Update the list of the current month, the table and the date when a version adds something visible, and add a line under "What runs regularly" once an automation with Claude runs.

`/claude-models/` (DE `/de/claude-modelle/`) describes the Claude model family from Anthropic's own pages only, with a source under every section. Its last section, "How this page is checked", lists which pages were checked on which day and what is still open: keep it true with every update. Last full check: December 24, 2026 (Opus 5.6 and Sonnet 5.6). Re-check it against the models overview, pricing and deprecations pages when Anthropic announces a model, and change the date in `updated`. Two parts fill up over time: community feedback after each meetup, and the slides.

Both pages are linked in the footer.

## Ambassador kit

`/ambassador-kit/` (EN and DE) offers the skill `claude-community-chapter-site` for other Claude Community Ambassadors: Claude Code builds a chapter website like this one with it. The footer of every page links it ("Are you a Claude Community Ambassador?"), next to the brand, with the disclaimer below.

- The skill is `kit/claude-community-chapter-site/SKILL.md`, in English. `hugo.toml` mounts `kit/` to `/kit/`, so the file and the zip are served as they are.
- After every change to the skill, run `make kit` and commit the zip with it.
- The skill names Linda Mohamed as its author and says she is a Claude Community Ambassador. Nothing else from this site goes into it: no address, email, phone, booking link, photo or legal notice details. Its legal notice step explains what Austria (§ 25 MedienG, § 5 ECG, § 63 GewO, § 14 UGB), Germany (§ 5 DDG, § 18 MStV) and other countries require, without any of this site's details. § 25 MedienG and § 5 ECG were checked on RIS and § 5 DDG on gesetze-im-internet.de on 12.11.2026; § 18 MStV could not be checked against an official text, so the skill says to check the current text.

## Meetup preparation guide

`/prep-guide/` (EN) and `/de/vorbereitung/` (DE), adapted from the prep guide on awscommunity.at, with its own layout `layouts/prep-guide.html` (`layout: prep-guide`). All text sits in the front matter, in the same structure in both languages: `tools` (call, Sessionize, Luma), `process` (five timeline steps, each tagged with who it is for via `who`), `roles`, `needs`, `agenda` and `contact`. The header shows the whole Meetup plate when `brand_plates` is on. The agenda is the AWS User Group Vienna one (awscommunity.at prep guide): doors 17:00, welcome 18:00, host introduction 18:10, talk 1 18:20 to 19:00, talk 2 19:20 to 20:00, networking from 20:00. The AWS page leaves 19:00 to 19:20 unnamed; here it is called a break. It does not say who pays for food and drinks: that is agreed with each host.

Icons: `layouts/_partials/icon.html`, line icons drawn for this site (24 px grid, `currentColor`), called as `partial "icon.html" "calendar"`. They are not the Claude logo and not cut out of the plates: the plates are only used whole.

## Brand plates switch

```toml
[params]
  brand_plates = true
```

- `true`: the hero, the five format cards, the Open Graph image and the Apple touch icon use the official "CLAUDE COMMUNITY" Vienna plates.
- `false`: the hero and the format cards are text only, and the Open Graph image and touch icon come from `static/images/neutral/` (plain Lora lettering on terracotta, no plate, no arched mark).

Linda confirmed on 11.11.2026 that she is a Claude Community Ambassador, so the plates stay on (see "Wording on the relationship to Anthropic" below).

## Brand assets

The plates come from the Claude Community city asset skill (`city-community-assets`). `make assets` runs:

```
uv run --with pillow python3 scripts/generate.py "Vienna" --out assets-src/vienna
```

inside the skill folder, then writes lossless WebP versions at 540 and 1080 px wide to `static/images/brand/`, plus a PNG of the City plate for Open Graph previews and a 180 px Apple touch icon. The plates are only resized, never cropped or recolored. The script finds the skill under `~/.claude/skills`. Override with `SKILL_DIR=/path/to/city-community-assets make assets`. Needs `uv` and `cwebp` (`brew install webp`).

The Anthropic Serif and Sans font files in the skill are licensed for the generator only. They are not part of this website. Headings use Lora (the skill's bundled OFL fallback, converted to WOFF2 without other changes), body text uses the system sans-serif stack.

Colors: terracotta `#D97757` and ink `#141413` from the plates, the plate off-white `#FAF9F5`, white and neutral grays.

Dark mode follows the operating system (`prefers-color-scheme`) until the visitor uses the switch in the header (`assets/js/theme.js`). The choice is kept in localStorage (`cc-theme`) only while it differs from the system setting, and an inline script in `head.html` applies it before the page paints. That storage is strictly necessary for a function the visitor asked for (§ 165 (3) TKG), so it needs no consent; the privacy pages describe it. Without JavaScript the switch is hidden and the system setting applies. Colors are theme tokens at the top of `assets/css/main.css` (`--bg`, `--fg`, `--surface`, `--line`, `--muted`, `--deep` and the button tokens); the hero stays terracotta with ink in both modes because the plates are drawn on terracotta.

Wide screens: from 1440px the column is 1320px and the base size 17px, from 1920px 1520px and 18px.

Links to other sites open in a new tab (`layouts/_partials/is-external.html`, used by the templates and by the markdown link hook `layouts/_markup/render-link.html`). Screen readers hear "(opens in a new tab)" / "(öffnet in einem neuen Tab)" from a CSS rule. Links on this site and mailto: links stay in the same tab.

## Organizer photo

Linda's official portrait, the one she uses everywhere. The 3107 px original is not in the repo. The web versions in `static/images/organizer/` are 300, 600 and 900 px (1x to 3x at the 300 CSS px it shows at), WebP with a JPEG fallback. They are converted from Display P3 to sRGB, and all metadata is stripped. To replace the photo, from a square original:

```
sips -m "/System/Library/ColorSync/Profiles/sRGB Profile.icc" original.png --out srgb.png
for w in 300 600 900; do
  sips -Z $w srgb.png --out $w.png
  sips -s format jpeg -s formatOptions 82 $w.png --out static/images/organizer/linda-mohamed-$w.jpg
  cwebp -q 80 -metadata none $w.png -o static/images/organizer/linda-mohamed-$w.webp
done
exiftool -overwrite_original -all= static/images/organizer/linda-mohamed-*.jpg
```

## Event pages and prompt cards

An event has one content file per language with `layout: "event"` (see `content/en/event-2-claude-conversation-vienna-hosted-at-ebcont.md`) and one data file, `data/events/<event>.json`: the name of the deck PDF, one alt text per slide and a `hold` list.

- **Slides:** `make event-slides EVENT=vienna-conversation DECK=/path/to/deck.pdf` writes `static/events/<event>/slides/NN.webp` and the deck PDF (needs uv). A slide number in `hold` is left out of the viewer and cut from the PDF; run the target again after changing the list, and before the commit, so a held slide never enters the history. The alt texts in the data file are public too: keep the one of a held slide neutral.
- **Handouts:** PDF files in `static/events/<event>/downloads/`, listed under `resources` in the content file. The page links each one with a plain "Open" link that opens it in the browser in a new tab; there is no download button and no file size, and the same goes for the deck under the slides (`slides.open_label`). They are copies; the originals stay where Linda keeps them. A handout that is only partly released gets a copy with those pages only, and the page range in its file name.
- **The running part:** on the day of the event, `assets/js/event.js` marks the agenda row whose time has come. `agenda.date`, `agenda.offset` and `agenda.end` in the front matter set the clock.
- **The footer** links to the page named in `event_path` in `i18n/*.toml`. The start page finds the next event by itself.
- **Agenda details:** an agenda item with a `detail` block opens on a click into a panel (plain `<details>`, works without JavaScript): `lead`, `steps` (icon, title, text; `flow: true` draws arrows between them), `groups` (label, items, note), `questions` (label, items with icon and text), `notes` (the field notes pages), `hosts: true` (the people of the `hosts` block) and `pacman: true` (the drawing of the `pacman` block). The length of each part is worked out from the times; `open: true` marks an open end, `optional: true` a part people may skip. A plain `more` list still works. On the evening the running part opens by itself.
- **The hosts:** the `hosts` block of an event page (heading, text, people with name, role, text, link and either `photo` or `initials`, note). A person without a released picture gets `initials`.
- **An event that is only announced** needs no data file: leave out `event`, `agenda`, `slides` and `resources`, and add a `soon` block (see `content/en/event-3-claude-meetup-vienna-hosted-at-raiffeisen-bank-international.md`).
- **The overview** (`layout: "events"`, `/events/` and `/de/termine/`) lists every page with `layout: "event"`, the next one first, with filters for upcoming, planned and past and for the format. It reads the `card` block of each event page.
- **How far away an event is:** `card.start` and `card.end` (date-time with offset, for example `"2027-01-21T17:00:00+01:00"`), or `card.month` (`"2027-02"`) while only the month is known. `layouts/_partials/when.html` and `assets/js/when.js` turn them into the chip with the bars; the nearest event gets "Next up" and the pulsing dot. No date field, no chip.
- **The pre-show** (`layout: "preshow"`, see the version of December 22, 2026 in the git history) is for the room screen: the slides listed under `slides` rotate, and a bar follows the agenda of the event page named in `event_page` by the clock. A slide on the `hold` list is never shown, even if it is listed.

### Formats and events

- **A format** (`layout: "format"`, `/vienna-conversation/`, `/vienna-meetup/`, `/vienna-workshop/`, `/vienna-impact-lab/`, `/vienna-build-day/`) says how we run it in Austria and how to host it. It stays general and never names one date in its address. It lists every event whose `card.format` matches, by itself.
- **An event** has its own page, forever. The address holds the number (one count for every official Claude Community event in Austria, ours or not; Event #1 is Bregenz, November 24, 2026, whose card links to Luma), the format, the city and the host: `/vienna-1-claude-conversation-hosted-at-ebcont/`. Start from `archetypes/event.md`. If an address changes, for example once the host is known, add the old one to `aliases`.

### After an event: the recap

1. `card`: `past: true`, a `photo`, and a `status` line with the number of guests.
2. `recap`: thank you, numbers, and who did what. Names only with their consent.
3. Pictures: blur the name tags of guests in copies, never in the originals. Write `data/events/<event>-pictures.json` (number, English and German description, `top` for the highlights), then run `python3 scripts/event-pictures.py <event> <folder>`. It adds the photographer's credit to each picture and its metadata. Add the `pictures` block to the page.
4. `voices`: the Luma rating, short quotes without names, and links to our own posts on LinkedIn. A post of a guest is linked only if the guest agrees.
5. Slides: `make event-slides`, with the `hold` list for slides that stay private.
6. What came out of it goes on the page of the format (`outcome`), and the recap links there with `format_link`.
7. `make check`, then look at both languages on a phone.

The prompt cards (`layout: "prompts"`) come from `data/prompts.json`, in English and German. `start` is the one starter message that sets up the guest's own Claude for the evening (limit `start_max_words`); the `cards` are sent after it in the same chat, and Claude answers from what it knows about the guest, so no card has blanks to fill in. A prompt above `max_words` stops the build, so a card stays one short message. Every card has a QR code that opens `/prompts/#<id>`, never the prompt itself, so a prompt can change without a new code. `make qr` draws the codes into `static/qr/` and writes `data/qr.json`; `make check` fails while they do not match the cards.

"Open in Claude" links to `https://claude.ai/new?q=<prompt>`. Anthropic documents a prefilled prompt for the desktop app ([Open Claude Desktop with a link](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link)) and, on phones, only for the Code tab ([Open the Claude mobile app with a link](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link)); both read on 21.12.2026. For the browser and the phone app's chat it is not documented, which is why every card also has a copy button and the page says so.

## Privacy

No cookies, no third-party fonts, no embeds. Since v2.3 the site counts visits with Plausible Analytics: one script from plausible.io in `layouts/_partials/head.html`, in production builds only (the local dev server loads nothing from another server). Plausible sets no cookie and stores nothing on the device; what it collects is described on the privacy pages under "Visitor statistics". That script and its requests to plausible.io are the only requests to another server until a visitor clicks an external link. What the script collects is set in the Plausible dashboard, not in this repository: on 21.12.2026 outbound links, file downloads and form submissions were switched on (the site has no form yet). When a setting changes there, or the first form is added, the privacy pages must follow. The Ambassador kit still tells other chapters to build without analytics; this site is the exception to its own kit. GitHub Pages logs visitor IP addresses for security (see the Datenschutz page). If a video is ever embedded, use a click-to-load facade with youtube-nocookie.com and add it to the Datenschutz page.

## Where the facts come from

Every factual sentence on the site has a public source. Research date: October 4, 2026.

| Claim on the site | Source |
|---|---|
| Claude is Anthropic's family of AI models | https://www.lindamohamed.com/claude-overview |
| Hub page, events "hosted globally by Claude Community Ambassadors", 33 countries and 67 cities (live counter, as of 04.10.2026), Discord and r/ClaudeAI | https://claude.com/community |
| Events "organized by local enthusiasts for everyone who loves building with Claude" | https://luma.com/claude-hv3a , https://luma.com/claude-fplq , https://luma.com/claude-jgiu |
| The hub page links to one global calendar on Luma; five recurring formats appear as tags on it | https://claude.com/community , https://luma.com/claudecommunity (calendar tags) |
| No event in Austria on the global calendar; nearest cities Budapest (about 215 km), Munich (about 355 km) and Nuremberg (about 410 km, events also in Fürth and Gräfenberg) | Luma API `calendar/get-items?calendar_api_id=cal-TOpA5LAFfuDeFpu` (future and past, 747 events), checked 04.10.2026. Next after those: Roncade near Treviso (about 420 km), Berlin (about 525 km). Straight-line distances from Vienna |
| Submit your build: quote from the hub page, Typeform form, "It's a community spotlight, not a contest." | https://claude.com/community , https://form.typeform.com/to/VIUAjxNi , https://support.claude.com/en/articles/15485501-submit-your-build-how-it-works-and-what-you-re-agreeing-to |
| Ambassador program: "Build and lead the Claude community in your city.", event funding, content, swag and promotion, monthly API credits, "No developer title required.", "Multiple ambassadors from the same city are welcome." | https://claude.com/community/ambassadors |
| Anthropic does not publish a definition of each format | No Anthropic page defines them (research, 04.10.2026) |
| Meetup | https://luma.com/claude-vb6t (Hamburg), https://luma.com/claude-7la4 (Munich) |
| Workshop | https://luma.com/claude-uhyq (Nuremberg), https://luma.com/claude-jgiu (Mexico City) |
| Conversation | https://luma.com/claude-326i (Oslo), https://luma.com/claude-ycsc (Zurich), https://luma.com/claude-ic8e (Munich) |
| Impact Lab | https://luma.com/claude-ggvx (Melbourne), https://luma.com/claude-98gz (Nuremberg) |
| Build Day | https://luma.com/claude-fplq (Detroit), https://claude.com/resources/articles/meet-the-winners-of-our-claude-opus-4-8-build-day-hackathon |
| Linda: Independent AI & Cloud Consultant and AWS Community Hero based in Vienna | https://www.lindamohamed.com/ |
| How companies take part elsewhere: as venue ("Hosted at X", "Venue: X"), as co-host on Luma, or with a use case talk without a sales pitch; no event page uses "sponsored" | 12 public Luma event pages, checked 11.11.2026: luma.com/claude-7la4, claude-vb6t, claude-uhyq, claude-ycsc, claude-326i, claude-fplq, claude-ggvx, claude-qn87, claude-6fvl, claude-xq8s, claude-wavu, claude-0rc8 |
| Hosts should not make their own graphics with the Claude name or logo | Anthropic trademark guidelines: use "only in materials we approve beforehand" (https://www.anthropic.com/legal/trademark-guidelines) |
| Linda is a Claude Community Ambassador | Linda's own statement, 11.11.2026. No public page names her yet (web search, 11.11.2026), so the site links to the program page https://claude.com/community/ambassadors. Its FAQ: "Can I talk about being an Ambassador publicly? Yes!" |
| 13+ years of experience | Linda's own statement, 11.11.2026 (lindamohamed.com/about still says 12+) |
| Call for speakers on Sessionize: 20 to 25 minute talk, 10 minute lightning talk or live demo, English or German, first-time speakers welcome | https://sessionize.com/claude-community-vienna/ (checked 11.11.2026). Talks and workshops both go through Sessionize; the call needs a workshop format added (Sessionize supports several formats as a choice field: https://sessionize.com/playbook/fields-explained) |
| AWS Community Hero since 2023 | AWS Heroes directory (entry `community-heroes#linda-mohamed`) |
| AWS User Group Vienna since 2020 and 2,000+ members, AWS Women's User Group Vienna, speaking list, FH Burgenland from autumn 2026 | https://www.lindamohamed.com/about |
| Chairwoman of Förderverein AWS Community DACH e.V.; co-organizer of the Austrian AWS user groups | aws-community-austria-website, `src/data/groups.ts` |
| Claude overview and Claude Code workflow post | https://www.lindamohamed.com/claude-overview , https://www.lindamohamed.com/blog/claude-limits-workaround-notion-workflow |
| Impressum details | https://www.lindamohamed.com/imprint |
| GitHub Pages logs IP addresses; GitHub and the Data Privacy Framework | https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection , https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement |

Wording on the relationship to Anthropic: the site says "community-run" and "This is not a website of Anthropic". It does not say "official" or "supported by Anthropic". Anthropic's trademark guidelines forbid implying sponsorship or affiliation unless Anthropic expressly authorises it (https://www.anthropic.com/legal/trademark-guidelines). Linda confirmed on 11.11.2026 that she is a Claude Community Ambassador, and the site now says so. It still does not say "supported by Anthropic" or "official": check the Ambassador Agreement for the approved wording before adding either.

## Going live

1. **Create the public GitHub repository** `claudecommunity.at` under the `mzzavaa` account and push `main`. Public, because GitHub Pages on a private repository needs a paid GitHub plan.
2. **Enable Pages:** Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. **Custom domain:** Settings > Pages > Custom domain: `claudecommunity.at`. With a custom GitHub Actions workflow, this setting is what keeps the domain; GitHub Pages ignores the CNAME file. `static/CNAME` is kept only as documentation.
4. **Verify the domain for the account** (protects against domain takeover): GitHub profile Settings > Pages > Verified domains > Add a domain. GitHub shows a TXT record (`_github-pages-challenge-mzzavaa.claudecommunity.at`). Add it at the registrar, wait for DNS, click Verify.
5. **DNS at the registrar:**

   | Host | Type | Value |
   |---|---|---|
   | `@` | A | 185.199.108.153 |
   | `@` | A | 185.199.109.153 |
   | `@` | A | 185.199.110.153 |
   | `@` | A | 185.199.111.153 |
   | `@` | AAAA | 2606:50c0:8000::153 |
   | `@` | AAAA | 2606:50c0:8001::153 |
   | `@` | AAAA | 2606:50c0:8002::153 |
   | `@` | AAAA | 2606:50c0:8003::153 |
   | `www` | CNAME | mzzavaa.github.io |

6. **Run the deploy:** push to `main` or start "Deploy Hugo site to GitHub Pages" from the Actions tab. The deploy stops with an error while any page still shows a `TODO` line (`make placeholders`), so fill in the Impressum first.
7. **Enforce HTTPS:** Settings > Pages > Enforce HTTPS, once the certificate is issued (can take up to an hour after DNS resolves).
8. Check `https://claudecommunity.at/`, `https://claudecommunity.at/de/` and `https://www.claudecommunity.at/` (redirects to the apex).

## Still a placeholder

- `params.luma_url` points at the global calendar. Once an event is public on Luma, set `register.url` on its page (en and de) to its own address. A link to the events of one city: `/events/?city=vienna`.
- Prep guide agenda: one visible **TODO** line on both language versions. The times are the ones from the AWS User Group Vienna meetups and need Linda's confirmation. The deploy refuses to publish while it is there.
- Impressum and Imprint follow the WKO brochure "Das korrekte Website Impressum für nicht im Firmenbuch eingetragene Einzelunternehmen" (Stand August 2025, https://www.wko.at/oe/internetrecht/das-korrekte-website-impressum-nicht-fb-eingetr-eu.pdf). Still open, and no longer shown on the page since 13.11.2026: a second direct contact besides email (usually a phone number), the UID number if there is one, and a check of the Fachgruppe in the Firmen A-Z. The gate matches `TODO (`, the form every placeholder line uses, so copy that merely mentions the word does not block a deploy. § 14 UGB is not cited because it applies only to businesses in the Firmenbuch. There is no reference to the EU OS platform: the ODR regulation was repealed with effect from July 20, 2025 (WKO). The deploy refuses to publish while a TODO is there.
- `params.organizer_site_at_live = false`: the footer leaves out the link to `https://lindamohamed.at/` until that site is live. Set it to `true` once it is.
- Anthropic support wording ("supported by Anthropic"): not used until the Ambassador Agreement wording is checked (see above).

## Newsletter and community projects

- Both forms live in Kajabi: "Claude Community Austria: Newsletter" (2149821269) and "Claude Community Austria: Project or event" (2149821275), double opt-in, with a mail to Linda for each project. `layouts/form.html` shows them in the design of this site. The field names (`custom_…`) are the ones of Kajabi.
- `/share-a-project/` is not in the sitemap and has `noindex`. The address of the form is set only on click.
- A shared project: only confirmed entries. Open the links in a private window, look at the owner of the domain and the repository, what it asks for (login, payment, personal data, installation, keys) and whether it uses names or logos of others. Then `hugo new projects-NAME.md --kind project`, in en and de, show it to the maker, and set `draft: false`.
