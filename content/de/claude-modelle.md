---
title: "Die Claude-Modellfamilie"
translationKey: "claude-models"
description: "Die Claude-Modelle von Anthropic: die aktuellen Modelle, wo Sie sie nutzen, der Zeitverlauf seit Claude 3, eingestellte Modelle, wo Updates erscheinen, Feedback aus der Community und welches Modell wo eingesetzt wurde."
updated: "Abgeglichen mit den Seiten von Anthropic am 24. Dezember 2026. Modelle und Preise ändern sich oft. Jeder Abschnitt nennt die Seiten, aus denen er stammt, und der letzte Abschnitt sagt, wie diese Seite geprüft wird."
---

## Was Claude ist

Claude ist eine Familie von KI-Modellen von Anthropic. Dieselben Modelle laufen in den Claude-Apps, in Claude Code und auf der Claude Platform für Entwicklerinnen und Entwickler. In den Apps teilen sich Chat und Cowork einen Ort. Anthropic teilt die Modelle in Stufen ein: Haiku ist am schnellsten, Sonnet verbindet Geschwindigkeit und Intelligenz, und Opus ist für lange agentische Arbeit gedacht. Fable und Mythos bilden eine Stufe über Opus.

Quellen: [Models overview](https://platform.claude.com/docs/en/models/overview), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5), [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)

## Die aktuellen Modelle

Die Empfehlung von Anthropic für alle, die unsicher sind: „start with Claude Opus 5.6 for most workloads“, also mit Claude Opus 5.6 beginnen. Fable 5.2 ist für anspruchsvolles Schlussfolgern und lange agentische Arbeit gedacht, oder für Fälle, in denen Opus 5.6 mit höherer Effort-Einstellung nicht reicht.

| Modell | Wofür es laut Anthropic gedacht ist | Erschienen | Kennt die Welt bis | API-Preis pro Million Tokens, Eingabe / Ausgabe |
|---|---|---|---|---|
| Fable 5.2 | Anspruchsvolles Schlussfolgern und lange agentische Aufgaben | 9. Nov. 2026 | Juni 2026 | 8 $ / 40 $ |
| Opus 5.6 | Lang laufendes agentisches Programmieren und Wissensarbeit | 21. Dez. 2026 | Oktober 2026 | 4 $ / 20 $ |
| Sonnet 5.6 | Die beste Verbindung aus Geschwindigkeit und Intelligenz | 21. Dez. 2026 | Oktober 2026 | 2 $ / 10 $ |
| Haiku 5.5 | Große Mengen und zeitkritische Aufgaben wie Klassifizieren, Extrahieren und Weiterleiten | 7. Okt. 2026 | Juni 2026 | ab 0,10 $ / 0,50 $ |

Alle vier lesen bis zu 1 Million Tokens und schreiben bis zu 128.000. Haiku 5.5 kostet bei Prompts über 100.000 Tokens 0,50 $ / 2,50 $. Batch-Verarbeitung kostet die Hälfte. Der Fast Mode kostet 8 $ / 40 $ für Opus 5.6 und 16 $ / 80 $ für Fable 5.2.

Quellen: [Models overview](https://platform.claude.com/docs/en/models/overview) für Beschreibungen, Grenzen und Wissensstand, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) für die Preise, [Modellankündigungen](https://www.anthropic.com/news/models) für die Erscheinungsdaten

## Was sich mit Opus 5.6 und Sonnet 5.6 geändert hat

- **Gleiche Preise** wie Opus 5.5 und Sonnet 5.5.
- **Sonnet 5.6 ist der Standard im Free-Plan.** Beide Modelle gibt es in allen bezahlten Plänen.
- **Thinking ist immer an** in Sonnet 5.6.
- **Schutzmaßnahmen:** Anthropic nennt fünf Bereiche: Biologie, Cybersicherheit, Kryptografie, einen schmalen Teil der KI-Forschung (Pretraining von Sprachmodellen) und schädliche Bilder. Eine blockierte Anfrage geht in den meisten Fällen an ein früheres Modell. Anthropic schreibt, dass diese Schutzmaßnahmen vorsichtig eingestellt sind und nützliche Arbeit blockieren können, und dass die allgemeine Veröffentlichung von Opus 5.6 zurückgehalten wurde, um sie zu verstärken.
- **Claudes Verfassung:** Am selben Tag erschien eine aktualisierte Fassung. Anthropic schreibt, dass sie der Fassung vom Jänner 2026 weitgehend entspricht.

Quellen: [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude Changelog, 21. Dezember 2026](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6), [System Card](https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card), [Updating Claude's constitution](https://www.anthropic.com/news/updating-claudes-constitution)

## Mythos: die eingeschränkte Stufe

Mythos ist dasselbe zugrunde liegende Modell wie Fable, „with the safeguards lifted in some areas“, also mit in einigen Bereichen aufgehobenen Schutzmaßnahmen. Mythos 5.2 hat denselben Preis wie Fable 5.2. Der Zugang läuft über das Cyber Verification Program von Anthropic mit drei Stufen: Defense Access, Red Team Access und Specialized Access. Einzelpersonen können sich nur für Defense Access bewerben.

Quellen: [Cyber Verification Program](https://support.claude.com/en/articles/14604842), [Introducing Claude Fable 5 and Claude Mythos 5](https://www.anthropic.com/news/claude-fable-5-mythos-5), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

## Wo Sie sie nutzen

- **Claude-Apps (Web, Desktop, Mobil):** Der Free-Plan hat Sonnet und Haiku, bezahlte Pläne zusätzlich Opus. Fable gibt es nicht im Free-Plan. Bei Max, Ultra und Premium-Plätzen kann bis zur Hälfte der wöchentlichen Nutzung ohne Aufpreis auf Fable entfallen. Bei Pro und Standard-Plätzen wird Fable mit Nutzungsguthaben bezahlt.
- **Claude Code:** in bezahlten Plänen, nicht im Free-Plan. Das Standardmodell ist Opus 5.6 bei Pro, Max, Ultra, Team und über die API. Enterprise bleibt bei Opus 5.5, solange die Organisation Opus 5.6 nicht freigibt.
- **Cowork:** „Claude Code's agentic capabilities to knowledge work beyond coding“, also die agentischen Fähigkeiten von Claude Code für Wissensarbeit über das Programmieren hinaus. Es ist ein Modus im selben Eingabefeld wie der Chat, in bezahlten Plänen.
- **Claude Platform und die Clouds:** die Claude API, Amazon Web Services, Google Cloud und Microsoft Foundry.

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
- **15. September 2026:** [Claude Fable 5.1 und Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1). Die Ankündigung trägt das Datum 15. September. Die Seite zu den Einstellungen rechnet ab 1. September.
- **22. September 2026:** [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5), „the first model in our new Claude 5.5 family“, das erste Modell der Claude-5.5-Familie
- **28. September 2026:** [Claude Sonnet 5.5](https://www.anthropic.com/claude-sonnet-5-5)
- **7. Oktober 2026:** [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5)
- **9. November 2026:** [Claude Fable 5.2 und Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- **21. Dezember 2026:** [Claude Opus 5.6 und Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

Quellen: [Die Modellankündigungen von Anthropic](https://www.anthropic.com/news/models) für jedes Datum und die verlinkte Ankündigung für jeden Eintrag. Die Seite zu den Einstellungen ist im nächsten Abschnitt verlinkt.

## Eingestellte Modelle

Anthropic kündigt die Einstellung eines öffentlich verfügbaren Modells mindestens 60 Tage vorher an. Als Nächstes wird Opus 4.5 am 22. Jänner 2027 eingestellt, als Ersatz nennt Anthropic Opus 5.6 oder Opus 5.5. Mythos Preview ist seit 9. Juni 2026 abgekündigt, ein Datum für die Einstellung gibt es noch nicht.

| Modell | Eingestellt |
|---|---|
| Claude Sonnet 4.5 | 30. November 2026 |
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
- [Claude Changelog](https://claude.com/changelog)
- [Release Notes der Claude Platform](https://platform.claude.com/docs/en/release-notes/overview)
- [Release Notes der Claude-Apps](https://support.claude.com/en/articles/12138966-release-notes)
- [Neues in Claude Code](https://code.claude.com/docs/en/whats-new)
- [System Cards](https://www.anthropic.com/system-cards)
- [System Prompts](https://platform.claude.com/docs/en/release-notes/system-prompts)
- [Claudes Verfassung](https://www.anthropic.com/constitution)
- [Transparency Hub](https://www.anthropic.com/transparency)

## Feedback aus der Community

Von der ersten Conversation in Wien am 22. Dezember 2026: Der Raum hat sich Events rund um neue Modelle gewünscht und Hands-on mit neuen Modellen und neuen Funktionen. Die ganze Liste steht im [Rückblick auf den Abend](/de/vienna-1-claude-conversation-hosted-at-ebcont/#outcome).

Direkt an Anthropic: der [Daumen-runter-Button in den Apps](https://support.claude.com/en/articles/8525154), [`/feedback` in Claude Code](https://code.claude.com/docs/en/commands) sowie der Claude Discord und r/ClaudeAI, beide verlinkt auf der [Seite der Claude Community](https://claude.com/community).

## Welches Modell wo eingesetzt wurde

- **Diese Website:** Das Modell steht in jeder Änderung. 11. und 12. November 2026: Claude Opus 5.5. 13. November und 21. Dezember: Claude Fable 5.2. 21. bis 24. Dezember: Claude Opus 5.6 und Claude Fable 5.2. Was Claude macht, steht unter [Was Claude auf dieser Seite macht](/de/claude-auf-dieser-seite/).
- **Die Plates:** mit Claude Opus 5.5 erstellt, mit den City Assets der Claude Community.
- **Die Meetups:** das Modell hinter jedem Vortrag und jeder Demo, ergänzt nach jedem Meetup.

## Wie diese Seite geprüft wird

- **Nur die eigenen Seiten von Anthropic** dienen als Quellen. Nachrichtenseiten und Benchmark-Seiten nicht.
- **Geprüft am 24. Dezember 2026:** Models overview, Pricing, Model deprecations, die Modellankündigungen, die Ankündigung und der Changelog zu Opus 5.6 und Sonnet 5.6, die Modellkonfiguration von Claude Code, Claude pricing, die Hilfeartikel zu Fable, Cowork und dem Cyber Verification Program sowie das Update der Verfassung.
- **Wörter in Anführungszeichen** stammen von Anthropic, von der Seite, die unter dem Abschnitt genannt ist. Alles andere ist unsere Zusammenfassung.
- **Ein offener Punkt:** das Erscheinungsdatum von Fable 5.1 und Mythos 5.1, siehe Zeitverlauf.
- **Am 24. Dezember nicht erneut geprüft:** die Ankündigungen vom März 2024, die Release Notes der Apps und die Seiten hinter den Feedback-Links. Sie wurden zuletzt am 11. November 2026 geprüft.
- **Recherchiert von:** Claude Fable 5.2, für Linda Mohamed, die entscheidet, was veröffentlicht wird.

## Folien

Die folgen hier.
