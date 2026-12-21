---
title: "Prompt cards"
linkTitle: "Prompt cards"
translationKey: "prompts"
layout: "prompts"
description: "Nine short prompts for the Vienna Claude Conversation. Scan a card with your phone and the prompt is ready to copy or to open in Claude. Each one is a single short message."
kicker: "Vienna Claude Conversation · 22 December 2026"
lead: "Nine prompts for the parts of the evening. Scan a card with your phone, or open this page on it. Fill in the brackets, send, and read the answer out loud to a person."

how:
  heading: "How it works"
  steps:
    - icon: "screen"
      title: "Scan or open"
      text: "On a large screen every card has a QR code. It opens this page on your phone, at that card. No app is needed for that."
    - icon: "clipboard"
      title: "Copy or open"
      text: "\"Copy the prompt\" puts it on your clipboard. \"Open in Claude\" opens Claude in a new tab. Whether the prompt is already typed in there depends on your app, see below."
    - icon: "send"
      title: "Fill in and send"
      text: "Replace the words in [brackets] with your own. One message, one short answer."
  notes:
    - "The cards are small on purpose. Every prompt is one message of at most 50 words and asks for an answer of a few lines, so one card uses little of your Claude usage."
    - "Paste each card into a new chat, with web search switched off. A long chat and a search both use more, as Anthropic's page on [usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) explains."
    - "\"Open in Claude\" has not been tried on every phone. If Claude opens without the prompt, go back, copy it and paste it. Anthropic documents a link with a typed-in prompt for the [desktop app](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link) only, and in another form than the one used here. For the browser and the phone app it is not documented."

cards:
  heading: "The cards"
  text: "In the order of the evening. The line above each title says when to use it and where it goes in your field notes."
  notes:
    - "The prompts were written with Claude Code, an AI agent, from the field notes and the slides of the evening. What Claude does on this website is described on [its own page](/claude-on-this-site/)."

everything:
  heading: "Everything from the evening"
  text: "Two ways to take it with you. The first costs nothing. The second is optional and runs on your own Claude usage."
  link:
    when: "Free"
    title: "As a link"
    text: "The agenda and the published slides and handouts are on the event page, to read and to download."
    label: "Open the handouts"
    qr_alt: "QR code that opens the handouts of the evening on a phone."
  claude:
    when: "Optional · on your own usage"
    title: "Let Claude read it"
    prompt: "Read the page at EVENT_URL and give me an overview in five lines. It is the page of the Vienna Claude Conversation on 22 December 2026, with the agenda and a line on every published slide and handout. Then ask me what I want to do with it."
    cost: "Claude reads a web page for this, so it uses more of your usage than a card. Web access has to be switched on in Claude. Claude gets the text of the page and one line per slide. The slides and handouts themselves are pictures, and Claude does not read those from the page."
    qr_alt: "QR code that opens this prompt on a phone."

share:
  heading: "Show this page to the room"
  text: "This code opens the prompt cards on a phone. Put the page on a screen, or pass your phone to the person next to you."
  event_label: "Agenda, slides and handouts"
  qr_alt: "QR code that opens the prompt cards page on a phone."
---
