---
title: "Die Claude-Modellfamilie"
translationKey: "claude-models"
description: "Die Claude-Modelle von Anthropic: die aktuellen Modelle, wo Sie sie nutzen, der Zeitverlauf seit Claude 3, eingestellte Modelle, wo Updates erscheinen, Feedback aus der Community und welches Modell wo eingesetzt wurde."
updated: "Abgeglichen mit den Seiten von Anthropic am 11. November 2026. Modelle und Preise ändern sich oft. Jeder Abschnitt verlinkt die Seite, aus der er stammt."
---

## Was Claude ist

Claude ist eine Familie von KI-Modellen von Anthropic. Dieselben Modelle laufen in den Claude-Apps, in Claude Code, in Claude Cowork und auf der Claude Platform für Entwicklerinnen und Entwickler. Anthropic teilt sie in Stufen ein: Haiku ist am schnellsten, Sonnet verbindet Geschwindigkeit und Intelligenz, und Opus ist für lange agentische Arbeit gedacht. Fable und Mythos bilden eine Stufe über Opus.

Quellen: [Models overview](https://platform.claude.com/docs/en/models/overview), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5)

## Die aktuellen Modelle

Die Empfehlung von Anthropic: „If you're unsure which model to use, start with Claude Opus 5.5 for most workloads.“ Wer unsicher ist, beginnt also mit Claude Opus 5.5.

| Modell | Wofür es laut Anthropic gedacht ist | Erschienen | API-Preis pro Million Tokens, Eingabe / Ausgabe |
|---|---|---|---|
| Fable 5.2 | Anspruchsvolles Schlussfolgern und lange agentische Aufgaben | 9. Nov. 2026 | 8 $ / 40 $ |
| Opus 5.5 | Lang laufendes agentisches Programmieren und Wissensarbeit | 22. Sep. 2026 | 4 $ / 20 $ |
| Sonnet 5.5 | Die beste Verbindung aus Geschwindigkeit und Intelligenz | 28. Sep. 2026 | 2 $ / 10 $ |
| Haiku 5.5 | Große Mengen und zeitkritische Aufgaben wie Klassifizieren, Extrahieren und Weiterleiten | 7. Okt. 2026 | ab 0,10 $ / 0,50 $ |

Alle vier lesen bis zu 1 Million Tokens, schreiben bis zu 128.000, kennen die Welt bis Juni 2026 und verarbeiten Text und Bilder. Haiku 5.5 kostet bei Prompts über 100.000 Tokens 0,50 $ / 2,50 $.

Quellen: [Models overview](https://platform.claude.com/docs/en/models/overview), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

## Mythos: die eingeschränkte Stufe

Mythos ist dasselbe zugrunde liegende Modell wie Fable, „with the safeguards lifted in some areas“, also mit in einigen Bereichen aufgehobenen Schutzmaßnahmen. Mythos 5.2 hat dieselben Eckdaten und denselben Preis wie Fable 5.2. Es steht nur Organisationen offen, die über die Programme von Anthropic verifiziert sind, etwa das Cyber Verification Program.

Quellen: [Claude Mythos access](https://support.claude.com/en/articles/14604842), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5)

## Wo Sie sie nutzen

- **Claude-Apps (Web, Desktop, Mobil):** Der Free-Plan hat Sonnet und Haiku, bezahlte Pläne zusätzlich Opus. Fable gibt es nicht im Free-Plan. Bei Max, Ultra und Premium-Plätzen kann bis zur Hälfte der wöchentlichen Nutzung ohne Aufpreis auf Fable entfallen. Bei Pro und Standard-Plätzen wird Fable mit Nutzungsguthaben bezahlt.
- **Claude Code:** standardmäßig Opus 5.5, in jedem bezahlten Plan und über die API.
- **Claude Cowork:** „Claude Code's agentic capabilities to knowledge work beyond coding“, also die agentischen Fähigkeiten von Claude Code für Wissensarbeit über das Programmieren hinaus, in bezahlten Plänen.
- **Claude Platform und die Clouds:** die Claude API, Amazon Bedrock, Google Cloud und Microsoft Foundry.

Quellen: [Claude pricing](https://claude.com/pricing), [Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan), [Claude Code model configuration](https://code.claude.com/docs/en/model-config), [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)

## Der Zeitverlauf

- **4. März 2024:** [Claude 3 Opus und Sonnet](https://www.anthropic.com/news/claude-3-family)
- **13. März 2024:** [Claude 3 Haiku](https://www.anthropic.com/news/claude-3-haiku)
- **21. Juni 2024:** [Claude 3.5 Sonnet](https://www.anthropic.com/news/claude-3-5-sonnet)
- **22. Oktober 2024:** [ein verbessertes Claude 3.5 Sonnet, Claude 3.5 Haiku und Computer Use](https://www.anthropic.com/news/3-5-models-and-computer-use)
- **24. Februar 2025:** [Claude 3.7 Sonnet und Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet)
- **22. Mai 2025:** [Claude Opus 4 und Sonnet 4](https://www.anthropic.com/news/claude-4)
- **5. August 2025:** [Claude Opus 4.1](https://www.anthropic.com/news/claude-opus-4-1)
- **29. September 2025:** [Claude Sonnet 4.5](https://www.anthropic.com/news/claude-sonnet-4-5)
- **15. Oktober 2025:** [Claude Haiku 4.5](https://www.anthropic.com/news/claude-haiku-4-5)
- **24. November 2025:** [Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5)
- **5. Februar 2026:** [Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6)
- **17. Februar 2026:** [Claude Sonnet 4.6](https://www.anthropic.com/news/claude-sonnet-4-6)
- **7. April 2026:** [Claude Mythos Preview und Project Glasswing](https://anthropic.com/glasswing)
- **16. April 2026:** [Claude Opus 4.7](https://www.anthropic.com/news/claude-opus-4-7)
- **28. Mai 2026:** [Claude Opus 4.8](https://www.anthropic.com/news/claude-opus-4-8)
- **9. Juni 2026:** [Claude Fable 5 und Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5). Von 12. bis 30. Juni waren beide [wegen US-Exportkontrollen ausgesetzt](https://www.anthropic.com/news/redeploying-fable-5), am 1. Juli kamen sie zurück.
- **30. Juni 2026:** [Claude Sonnet 5](https://www.anthropic.com/news/claude-sonnet-5)
- **24. Juli 2026:** [Claude Opus 5](https://www.anthropic.com/news/claude-opus-5)
- **1. September 2026:** [Claude Fable 5.1 und Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1)
- **22. September 2026:** [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5), „the first model in our new Claude 5.5 family“, das erste Modell der Claude-5.5-Familie
- **28. September 2026:** [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)
- **7. Oktober 2026:** [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5)
- **9. November 2026:** [Claude Fable 5.2 und Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)

Quelle: [Die Modellankündigungen von Anthropic](https://www.anthropic.com/news/models)

## Eingestellte Modelle

Anthropic kündigt die Einstellung öffentlich verfügbarer Modelle „at least 60 days“ vorher an, also mindestens 60 Tage im Voraus. Als Nächstes wird Sonnet 4.5 am 30. November 2026 eingestellt, Sonnet 5.5 ersetzt es.

| Modell | Eingestellt |
|---|---|
| Claude Opus 4.1 | 5. August 2026 |
| Claude Opus 4 und Sonnet 4 | 15. Juni 2026 |
| Claude 3 Haiku | 20. April 2026 |
| Claude 3.5 Haiku und 3.7 Sonnet | 19. Februar 2026 |
| Claude 3 Opus | 5. Jänner 2026 |
| Claude 3.5 Sonnet | 28. Oktober 2025 |
| Claude 2.x und Claude 3 Sonnet | 21. Juli 2025 |
| Claude 1 und Claude Instant | 6. November 2024 |

Quellen: [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [Anthropic's deprecation commitments](https://www.anthropic.com/news/deprecation-commitments)

## Wo Anthropic Updates veröffentlicht

- [Modellankündigungen](https://www.anthropic.com/news/models)
- [Release Notes der Claude Platform](https://platform.claude.com/docs/en/release-notes/overview)
- [Release Notes der Claude-Apps](https://support.claude.com/en/articles/12138966-release-notes)
- [Neues in Claude Code](https://code.claude.com/docs/en/whats-new)
- [System Cards](https://www.anthropic.com/system-cards)
- [System Prompts](https://platform.claude.com/docs/en/release-notes/system-prompts)
- [Transparency Hub](https://www.anthropic.com/transparency)

## Feedback aus der Community

Von den Meetups in Wien: was die Teilnehmenden über die Modelle sagen, gesammelt nach jedem Meetup, beginnend nach dem ersten.

Direkt an Anthropic: der [Daumen-runter-Button in den Apps](https://support.claude.com/en/articles/8525154), [`/feedback` in Claude Code](https://code.claude.com/docs/en/commands) sowie der Claude Discord und r/ClaudeAI, beide verlinkt auf der [Seite der Claude Community](https://claude.com/community).

## Welches Modell wo eingesetzt wurde

- **Diese Website:** Claude Code und die Grafiken aus Claude Cowork, beide mit Claude Opus 5.5. Claude Code läuft seit 11. November 2026 mit Opus 5.5. Was es macht, steht unter [Was Claude auf dieser Seite macht](/de/claude-auf-dieser-seite/).
- **Die Meetups:** das Modell hinter jedem Vortrag und jeder Demo, ergänzt nach jedem Meetup.

## Folien

Die folgen hier.
