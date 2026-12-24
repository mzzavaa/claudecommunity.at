---
title: "The Claude model family"
translationKey: "claude-models"
description: "The Claude models from Anthropic: the current lineup, where you use them, the timeline since Claude 3, retirements, where updates are published, community feedback and which model was used where."
updated: "Checked against Anthropic's pages on December 24, 2026. Models and prices change often. Every section names the pages it comes from, and the last section says how this page is checked."
---

## What Claude is

Claude is a family of AI models made by Anthropic. The same models run in the Claude apps, in Claude Code and on the Claude Platform for developers. In the apps, chat and Cowork share one home. Anthropic sorts the models into tiers: Haiku is the fastest, Sonnet combines speed and intelligence, and Opus is for long agentic work. Fable and Mythos form a tier above Opus.

Sources: [Models overview](https://platform.claude.com/docs/en/models/overview), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5), [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)

## The current models

Anthropic's advice for anyone who is unsure: "start with Claude Opus 5.6 for most workloads". Fable 5.2 is for demanding reasoning and long agentic work, or for cases where Opus 5.6 at a higher effort setting is not enough.

| Model | What Anthropic says it is for | Released | Knows the world up to | API price per million tokens, input / output |
|---|---|---|---|---|
| Fable 5.2 | Demanding reasoning and long-horizon agentic work | Nov 9, 2026 | June 2026 | $8 / $40 |
| Opus 5.6 | Long-running agentic coding and knowledge work | Dec 21, 2026 | October 2026 | $4 / $20 |
| Sonnet 5.6 | The best combination of speed and intelligence | Dec 21, 2026 | October 2026 | $2 / $10 |
| Haiku 5.5 | High-volume, latency-sensitive tasks such as classification, extraction and routing | Oct 7, 2026 | June 2026 | from $0.10 / $0.50 |

All four read up to 1 million tokens and write up to 128,000. Haiku 5.5 costs $0.50 / $2.50 for prompts over 100,000 tokens. Batch processing costs half. Fast mode costs $8 / $40 for Opus 5.6 and $16 / $80 for Fable 5.2.

Sources: [Models overview](https://platform.claude.com/docs/en/models/overview) for descriptions, limits and knowledge cutoffs, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) for prices, [Model announcements](https://www.anthropic.com/news/models) for release dates

## What changed with Opus 5.6 and Sonnet 5.6

- **Same prices** as Opus 5.5 and Sonnet 5.5.
- **Sonnet 5.6 is the default on the Free plan.** Both models are on all paid plans.
- **Thinking is always on** in Sonnet 5.6.
- **Safeguards:** Anthropic names five areas: biology, cybersecurity, cryptography, a narrow part of AI research (pretraining of language models) and harmful images. A blocked request is in most cases passed to an earlier model. Anthropic writes that these safeguards are conservative and can block useful work, and that it held back the general release of Opus 5.6 to strengthen them.
- **Claude's constitution:** an updated version was published on the same day. Anthropic writes that it is broadly similar to the January 2026 version.

Sources: [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude changelog, December 21, 2026](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6), [System card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card), [Updating Claude's constitution](https://www.anthropic.com/news/updating-claudes-constitution)

## Mythos: the limited tier

Mythos is the same underlying model as Fable "with the safeguards lifted in some areas". Mythos 5.2 has the same price as Fable 5.2. Access runs through Anthropic's Cyber Verification Program, which has three tiers: Defense Access, Red Team Access and Specialized Access. Individuals can apply for Defense Access only.

Sources: [Cyber Verification Program](https://support.claude.com/en/articles/14604842), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

## Where you use them

- **Claude apps (web, desktop, mobile):** the Free plan has Sonnet and Haiku, and paid plans add Opus. Fable is not on Free. On Max, Ultra and premium seats, up to half the weekly usage can go to Fable at no extra cost. Pro and standard seats pay for it with usage credits.
- **Claude Code:** on paid plans, not on Free. The default model is Opus 5.6 on Pro, Max, Ultra, Team and the API. Enterprise stays on Opus 5.5 unless the organization allows Opus 5.6.
- **Cowork:** "Claude Code's agentic capabilities to knowledge work beyond coding". It is a mode in the same message box as chat, on paid plans.
- **Claude Platform and the clouds:** the Claude API, Amazon Web Services, Google Cloud and Microsoft Foundry.

Sources: [Claude pricing](https://claude.com/pricing), [Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan), [Claude Code model configuration](https://code.claude.com/docs/en/model-config), [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)

## The timeline

- **March 4, 2024:** [Claude 3 Opus and Sonnet](https://www.anthropic.com/news/claude-3-family)
- **March 13, 2024:** [Claude 3 Haiku](https://www.anthropic.com/news/claude-3-haiku)
- **June 21, 2024:** [Claude 3.5 Sonnet](https://www.anthropic.com/news/claude-3-5-sonnet)
- **October 22, 2024:** [an upgraded Claude 3.5 Sonnet, Claude 3.5 Haiku and computer use](https://www.anthropic.com/news/3-5-models-and-computer-use)
- **February 24, 2025:** [Claude 3.7 Sonnet and Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- **May 22, 2025:** [Claude Opus 4 and Sonnet 4](https://www.anthropic.com/news/claude-4)
- **August 5, 2025:** [Claude Opus 4.1](https://www.anthropic.com/news/claude-opus-4-1)
- **September 29, 2025:** [Claude Sonnet 4.5](https://www.anthropic.com/news/claude-sonnet-4-5)
- **October 15, 2025:** [Claude Haiku 4.5](https://www.anthropic.com/news/claude-haiku-4-5)
- **November 24, 2025:** [Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5)
- **February 5, 2026:** [Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6)
- **February 17, 2026:** [Claude Sonnet 4.6](https://www.anthropic.com/news/claude-sonnet-4-6)
- **April 7, 2026:** [Claude Mythos Preview and Project Glasswing](https://anthropic.com/glasswing)
- **April 16, 2026:** [Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7)
- **May 28, 2026:** [Claude Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8)
- **June 9, 2026:** [Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5). From June 12 to June 30 both were [suspended under US export controls](https://www.anthropic.com/news/redeploying-fable-5), and they returned on July 1.
- **June 30, 2026:** [Claude Sonnet 5](https://www.anthropic.com/news/claude-sonnet-5)
- **July 24, 2026:** [Claude Opus 5](https://www.anthropic.com/news/claude-opus-5)
- **September 15, 2026:** [Claude Fable 5.1 and Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1). The announcement is dated September 15. The deprecations page counts from September 1.
- **September 22, 2026:** [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5), "the first model in our new Claude 5.5 family"
- **September 28, 2026:** [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)
- **October 7, 2026:** [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5)
- **November 9, 2026:** [Claude Fable 5.2 and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- **December 21, 2026:** [Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

Sources: [Anthropic's model announcements](https://www.anthropic.com/news/models) for every date, and the linked announcement for each entry. The deprecations page is linked in the next section.

## Retired models

Anthropic gives at least 60 days of notice before it retires a publicly released model. The next one: Opus 4.5 retires on January 22, 2027, and Anthropic names Opus 5.6 or Opus 5.5 as the replacement. Mythos Preview is deprecated since June 9, 2026, without a retirement date yet.

| Model | Retired |
|---|---|
| Claude Sonnet 4.5 | November 30, 2026 |
| Claude Opus 4.1 | August 5, 2026 |
| Claude Opus 4 and Sonnet 4 | June 15, 2026 |
| Claude 3 Haiku | April 20, 2026 |
| Claude 3.5 Haiku and 3.7 Sonnet | February 19, 2026 |
| Claude 3 Opus | January 5, 2026 |
| Claude 3.5 Sonnet | October 28, 2025 |
| Claude 2.x and Claude 3 Sonnet | July 21, 2025 |
| Claude 1 and Claude Instant | November 6, 2024 |

Sources: [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [Anthropic's deprecation commitments](https://www.anthropic.com/news/deprecation-commitments)

## Where Anthropic publishes updates

- [Model announcements](https://www.anthropic.com/news/models)
- [Claude changelog](https://claude.com/changelog)
- [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)
- [Claude app release notes](https://support.claude.com/en/articles/12138966-release-notes)
- [What's new in Claude Code](https://code.claude.com/docs/en/whats-new)
- [System cards](https://www.anthropic.com/system-cards)
- [System prompts](https://platform.claude.com/docs/en/release-notes/system-prompts)
- [Claude's constitution](https://www.anthropic.com/constitution)
- [Transparency Hub](https://www.anthropic.com/transparency)

## Feedback from the community

From the first Conversation in Vienna on December 22, 2026: the room asked for events around new models and for hands-on sessions with new models and new features. The full list is on the [recap of the evening](/vienna-1-claude-conversation-hosted-at-ebcont/#outcome).

To Anthropic directly: the [thumbs-down button in the apps](https://support.claude.com/en/articles/8525154), [`/feedback` in Claude Code](https://code.claude.com/docs/en/commands), and the Claude Discord and r/ClaudeAI, both linked from the [Claude Community page](https://claude.com/community).

## Which model was used where

- **This site:** the model is written into every change. November 11 and 12, 2026: Claude Opus 5.5. November 13 and December 21: Claude Fable 5.2. December 21 to 24: Claude Opus 5.6 and Claude Fable 5.2. What Claude does is on [what Claude does on this site](/claude-on-this-site/).
- **The plates:** made with Claude Opus 5.5, with the Claude Community city assets.
- **The meetups:** the model behind each talk and demo, filled in after each meetup.

## How this page is checked

- **Only Anthropic's own pages** are used as sources. News sites and benchmark sites are not.
- **Checked on December 24, 2026:** models overview, pricing, model deprecations, model announcements, the Opus 5.6 and Sonnet 5.6 announcement and changelog, Claude Code model configuration, Claude pricing, the Fable, Cowork and Cyber Verification Program help articles, and the constitution update.
- **Words in quotation marks** are Anthropic's, from the page named under that section. Everything else is our summary.
- **One open point:** the release date of Fable 5.1 and Mythos 5.1, see the timeline.
- **Not checked again on December 24:** the announcements of March 2024, the app release notes, and the pages behind the feedback links. They were last checked on November 11, 2026.
- **Researched by:** Claude Fable 5.2, for Linda Mohamed, who decides what is published.

## Slides

These will follow here.
