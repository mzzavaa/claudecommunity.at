---
title: "The Claude model family"
translationKey: "claude-models"
description: "The Claude models from Anthropic: the current lineup, where you use them, the timeline since Claude 3, retirements, where updates are published, community feedback and which model was used where."
updated: "Checked against Anthropic's pages on November 11, 2026. Models and prices change often. Every section links to the page it comes from."
---

## What Claude is

Claude is a family of AI models made by Anthropic. The same models run in the Claude apps, in Claude Code, in Claude Cowork and on the Claude Platform for developers. Anthropic sorts them into tiers: Haiku is the fastest, Sonnet combines speed and intelligence, and Opus is for long agentic work. Fable and Mythos form a tier above Opus.

Sources: [Models overview](https://platform.claude.com/docs/en/models/overview), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5)

## The current models

Anthropic's advice: "If you're unsure which model to use, start with Claude Opus 5.5 for most workloads."

| Model | What Anthropic says it is for | Released | API price per million tokens, input / output |
|---|---|---|---|
| Fable 5.2 | Demanding reasoning and long-horizon agentic work | Nov 9, 2026 | $8 / $40 |
| Opus 5.5 | Long-running agentic coding and knowledge work | 22 Sep 2026 | $4 / $20 |
| Sonnet 5.5 | The best combination of speed and intelligence | 28 Sep 2026 | $2 / $10 |
| Haiku 5.5 | High-volume, latency-sensitive tasks such as classification, extraction and routing | Oct 7, 2026 | from $0.10 / $0.50 |

All four read up to 1 million tokens, write up to 128,000, know the world up to June 2026, and take text and images. Haiku 5.5 costs $0.50 / $2.50 for prompts over 100,000 tokens.

Sources: [Models overview](https://platform.claude.com/docs/en/models/overview), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

## Mythos: the limited tier

Mythos is the same underlying model as Fable "with the safeguards lifted in some areas". Mythos 5.2 has the same specifications and price as Fable 5.2. It is only available to organizations verified through Anthropic's programs, such as the Cyber Verification Program.

Sources: [Claude Mythos access](https://support.claude.com/en/articles/14604842), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5)

## Where you use them

- **Claude apps (web, desktop, mobile):** the Free plan has Sonnet and Haiku, and paid plans add Opus. Fable is not on Free. On Max, Ultra and premium seats, up to half the weekly usage can go to Fable at no extra cost. Pro and standard seats pay for it with usage credits.
- **Claude Code:** Opus 5.5 by default on every paid plan and on the API.
- **Claude Cowork:** "Claude Code's agentic capabilities to knowledge work beyond coding", on paid plans.
- **Claude Platform and the clouds:** the Claude API, Amazon Bedrock, Google Cloud and Microsoft Foundry.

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
- **September 1, 2026:** [Claude Fable 5.1 and Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1)
- **September 22, 2026:** [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5), "the first model in our new Claude 5.5 family"
- **September 28, 2026:** [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)
- **October 7, 2026:** [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5)
- **November 9, 2026:** [Claude Fable 5.2 and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)

Source: [Anthropic's model announcements](https://www.anthropic.com/news/models)

## Retired models

Anthropic gives "at least 60 days' notice before model retirement for publicly released models". The next one: Sonnet 4.5 retires on November 30, 2026, and Sonnet 5.5 replaces it.

| Model | Retired |
|---|---|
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
- [Claude Platform release notes](https://platform.claude.com/docs/en/release-notes/overview)
- [Claude app release notes](https://support.claude.com/en/articles/12138966-release-notes)
- [What's new in Claude Code](https://code.claude.com/docs/en/whats-new)
- [System cards](https://www.anthropic.com/system-cards)
- [System prompts](https://platform.claude.com/docs/en/release-notes/system-prompts)
- [Transparency Hub](https://www.anthropic.com/transparency)

## Feedback from the community

From the Vienna meetups: what people say about the models, collected after each meetup, starting after the first one.

To Anthropic directly: the [thumbs-down button in the apps](https://support.claude.com/en/articles/8525154), [`/feedback` in Claude Code](https://code.claude.com/docs/en/commands), and the Claude Discord and r/ClaudeAI, both linked from the [Claude Community page](https://claude.com/community).

## Which model was used where

- **This site:** Claude Code and the Claude Cowork visuals, both with Claude Opus 5.5. Claude Code has run on Opus 5.5 since November 11, 2026. What it does is on [what Claude does on this site](/claude-on-this-site/).
- **The meetups:** the model behind each talk and demo, filled in after each meetup.

## Slides

These will follow here.
