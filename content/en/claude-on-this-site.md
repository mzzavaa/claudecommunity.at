---
title: "What Claude does on this site"
translationKey: "claude-on-this-site"
description: "How claudecommunity.at is built and maintained with Claude, which models did the work, what Linda does, what runs regularly, and where this is recorded."
updated: "Last updated: December 24, 2026"
---

## What this page is

This site is built and maintained with Claude. Linda Mohamed decides what goes on the site and reviews every page. Nothing here is published by Claude on its own.

## How the work is done

- **October and November 2026:** in Claude Code.
- **Since December 21, 2026:** in the Claude app, as longer tasks that run in the cloud. Claude works on a copy of the site's repository, builds the site, looks at it in a browser at several widths, in light and dark, in English and German, and publishes each change as its own version.
- **Before a version goes live** four checks run: a strict build, a check of every internal link, a check that the Ambassador kit matches its source, and a check of the QR codes.
- **In Linda's own browser,** with her watching: the newsletter form and the project form in Kajabi, and the draft of a Luma message. Claude does not send anything to people. Linda sends.

## Which model did the work

| When | Model | Changes |
|---|---|---|
| November 11 and 12, 2026 | Claude Opus 5.5 | 12 |
| November 13 and December 21, 2026 | Claude Fable 5.2 | 14 |
| December 21 to 24, 2026 | Claude Opus 5.6 | 81 |
| December 24, 2026 | Claude Fable 5.2 | 5 |

Five more changes carry no model: the first two versions and one housekeeping change in October, and one update of a GitHub Action that Dependabot proposed on December 4 and that was merged on December 21. What the models are is on [the Claude model family](/claude-models/).

## What Claude did in November

- Wrote the layouts, the styles and the scripts. No theme, no framework.
- Wrote the English and German copy from Linda's briefs.
- Researched the facts about the Claude Community and kept a public source for every claim. Checked that every link to another site is public.
- Wrote the Impressum and the privacy pages, the Impressum following the WKO brochure for sole traders.
- Prepared the organizer photo: three sizes, web colors, metadata removed.
- Built the community voting and its tests.
- Built the wider layout for large screens, the dark mode with its light and dark switch, and links to other sites that open in a new tab.
- Built the [meetup preparation guide](/prep-guide/) with its own line icons.
- Rebuilt the start page with diagrams and icons, and gave the header real pages instead of anchors.
- Wrote the skill in the [Ambassador kit](/ambassador-kit/), so other chapters can build a site like this one.
- Set up the checks that run before every deploy: a strict build, a link check, the vote server tests, a workflow audit and a secret scan.
- Keeps Hugo and the GitHub Actions up to date.

## What Claude did in December

- Built the events: a page for every event with its city and number, one timeline for all of Austria, the map of Austria as a filter, a page for every city and the circle that shows how far an event is.
- Built a page for every format, and the pages for speaking, hosting, projects, the newsletter, the Discord, the ambassadors and about.
- Built the recap of the first Conversation: the picture gallery, what came out of the evening, the slides and the thank you. The pictures on the site are copies in which the name tags of guests are not readable.
- Counted the topics from the registrations for the recap. No name and no personal data from the registrations is on the site.
- Made the slides and the handouts for the first Conversation from the official event template.
- Made the plates for Austria, Graz, Linz, Hartberg and Pinkafeld with the Claude Community city assets.
- Researched [the Claude model family](/claude-models/) from Anthropic's pages, with the sources under every section.

## What Claude Cowork did

The six Vienna plates: City, Meetup, Workshop, Conversation, Impact Lab and Build Day, made with Claude Opus 5.5 using the Claude Community city assets.

## What Linda does

Linda briefs every page, answers the open questions, checks the facts, corrects what is wrong and decides what is published. Most versions of this site exist because she looked at a page and asked for it to be better.

## What Claude gets wrong

Claude makes mistakes on this site: a text that got shorter and lost its meaning, a layout that did not fit, a detail that was guessed. Linda finds them, Claude corrects them, and the correction is a new version in the changelog. The site has 112 versions as of December 24, 2026.

## What runs regularly

Nothing runs on its own with Claude yet. The four checks run on every change, without Claude. Dependabot checks the GitHub Actions once a week and proposes updates. Automation with Claude is planned and will be listed here once it runs.

## Where this comes from

- **The changelog of the site:** one entry per version, with the date, what changed and who asked for it.
- **The history of the repository:** every change names the model that wrote it. The table above counts these names as of December 24, 2026.
- **One correction to that record:** four changes of December 24 (v8.37 to v8.40) name Claude Opus 5.6 although Claude Fable 5.2 wrote them. The table counts them under Fable 5.2.
- **This page** was written by Claude Fable 5.2 from these two records, for Linda, who decides what is published.
