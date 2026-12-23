---
title: "Prompt cards"
linkTitle: "Prompt cards"
translationKey: "prompts"
hero_picture: "581"
layout: "prompts"
description: "Your own Claude as a companion for the Vienna Claude Conversation: one starter message, then one short card per part of the evening. Claude answers from what it knows about you."
kicker: "Vienna Claude Conversation · December 22, 2026"
lead: "Let your own Claude take you through the evening. One starter message tells it how tonight works. Then you send one short card per part, and Claude answers from what it knows about you. Nothing to fill in."

how:
  heading: "How it works"
  steps:
    - icon: "clipboard"
      title: "Start once"
      text: "Open a new chat in your own Claude and send the starter. It holds the plan of the evening."
    - icon: "send"
      title: "One card after another"
      text: "At each part, send its card in the same chat, or just write \"next\"."
    - icon: "speech"
      title: "Say it out loud"
      text: "Claude answers from your own history. Read it, change what is not you, and say it to a person."
start:
  heading: "Start here"
  text: "Send this once, in a new chat. Claude tells you how the evening works and gives you your introduction."
  after: "Then stay in this chat."

cards:
  heading: "The cards"
  text: "In the order of the evening, in the same chat as the starter. The line above each title says when to send it and where the answer goes in your field notes."
  notes:
    - "Claude answers from what it knows about you: its memory, and your past chats where your plan can search them. Anthropic's help page on [chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) says which plans have what (read 21.12.2026). If your Claude knows nothing about you yet, it asks you three short questions first."
    - "It all happens in your own Claude account. Nothing of it reaches this website. Read an answer before you read it out: it comes from your own chats, and the starter asks Claude to leave out anything confidential, but you decide what the room hears."
    - "Stay in one chat for the evening, without web search. Every card is one message of at most 50 words, so the evening uses little of your Claude usage, as Anthropic's page on [usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) explains."
    - "\"Open in Claude\" has not been tried on every phone, and the starter and the cards were written on 21.12.2026 without a test in every Claude app. If Claude opens without the prompt, go back, copy it and paste it. Anthropic documents a link with a typed-in prompt for the [desktop app](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link) only."

    - "The starter and the cards were written with Claude, an AI model, from the field notes and the slides of the evening. What Claude does on this website is described on [its own page](/claude-on-this-site/)."

everything:
  heading: "Everything from the evening"
  text: "Two ways to take it with you. The first costs nothing. The second is optional and runs on your own Claude usage."
  link:
    when: "Free"
    title: "As a link"
    text: "The agenda and the handouts are on the page of the format, to open and read."
    label: "Open the handouts"
    qr_alt: "QR code that opens the handouts of the evening on a phone."
  claude:
    when: "Optional · on your own usage"
    title: "Let Claude read it"
    prompt: "Read the page at EVENT_URL and give me an overview in five lines. It is the page of the Conversation format of the Claude Community Austria, with the agenda, the results of the first evening and a line on every handout. Then ask me what I want to do with it."
    cost: "Claude reads a web page for this, so it uses more of your usage than a card. Web access has to be switched on in Claude. Claude gets the text of the page and one line per slide. The slides and handouts themselves are pictures, and Claude does not read those from the page."
    qr_alt: "QR code that opens this prompt on a phone."

share:
  heading: "Show this page to the room"
  text: "This code opens the prompt cards on a phone. Put the page on a screen, or pass your phone to the person next to you."
  event_label: "Agenda, slides and handouts"
  qr_alt: "QR code that opens the prompt cards page on a phone."
---
