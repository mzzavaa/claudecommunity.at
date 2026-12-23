---
title: "Conversation"
linkTitle: "Conversation"
translationKey: "format-conversation"
layout: "format"
format: "conversation"
description: "The Conversation format of the Claude Community Austria: how it works, the agenda, the handouts, what came out of the first one, and how to host one."
kicker: "How we do events in Austria"
lead: "One big open question, and the whole room answers it. No talks, no stage, no audience: everyone takes part."
plate: "vienna-conversation"
plate_alt: "Claude Community Vienna Conversation plate: two speech bubbles."

facts:
  - icon: "clock"
    label: "Time"
    text: "One evening. Our first one had three short rounds and three breaks."
  - icon: "people"
    label: "Group"
    text: "Our first one had about 50 people, in groups that change every round."
  - icon: "building"
    label: "Room"
    text: "Open space and high tables. No stage and no rows of chairs."
  - icon: "check"
    label: "To prepare"
    text: "One question, one moderator per group and the handouts below."

how:
  heading: "How it works"
  steps:
    - icon: "question"
      title: "One question"
      text: "Ours was: What should the Claude Community in Vienna be for?"
    - icon: "people"
      title: "Small groups"
      text: "Four groups, one moderator each. First by what you do, then by how you use Claude."
    - icon: "pen"
      title: "Alone, then together"
      text: "Two minutes of writing, then pairs, then the group."
    - icon: "cup"
      title: "Long breaks"
      text: "Twenty minutes after every round. That is where people connect."
    - icon: "mic"
      title: "Every group presents"
      text: "Four minutes each: best tips, wishes, open questions."

outcome:
  heading: "What came out of the first one"
  text: "From the evening on December 22, 2026, and from the registrations. No names."
  blocks:
    - heading: "Talks you would come for"
      text: "15 submitted talks, 10 votes on Slido, as many choices as you like. These got the most votes."
      max: 10
      bars:
        - { label: "Running a company alone with a team of Claude agents", value: 9 }
        - { label: "Four ways to split work across agents, measured on cost", value: 6 }
        - { label: "Loop engineering: when to let an agent run and when to step in", value: 6 }
        - { label: "Spending real money on AI: where is the business value?", value: 6 }
        - { label: "Local models first, cloud when needed: a hybrid approach", value: 5 }
        - { label: "Many agent-built worlds fused into one (live demos)", value: 5 }
        - { label: "After the first working app: judgment, ownership and maintenance", value: 5 }
    - heading: "Topics you asked for"
      text: "From 67 registrations on Luma, one topic per person, grouped by us."
      max: 22
      bars:
        - { label: "Daily workflow", value: 22 }
        - { label: "Agents", value: 18 }
        - { label: "Beyond code", value: 10 }
        - { label: "What is new", value: 10 }
        - { label: "Getting started, or something general", value: 7 }
  groups:
    heading: "Group by group"
    text: "What each group talked about: the topics from the registrations, which matched the evening, and what the moderators heard."
    items:
      - icon: "tools"
        title: "Engineers"
        text: "The biggest mix of interests."
        topics:
          - "Subagents and several agents working in parallel"
          - "Token use, cost and context limits"
          - "Hooks, MCP servers and code review in larger codebases"
          - "Testing prompts, skills and rules"
          - "Computer use and voice"
          - "What agent frameworks look like next"
      - icon: "building"
        title: "Founders and business"
        text: "From a first prototype to running a company with it."
        topics:
          - "Agents and automation for daily work"
          - "Prototyping quickly"
          - "Keeping long agent sessions reliable"
          - "Writing, and new features"
          - "Handling hallucinations"
          - "Cost"
      - icon: "book"
        title: "Study and research"
        text: "Claude for research and for studying."
        topics:
          - "Research and life sciences"
          - "How to support different ways of studying"
          - "Teaching with Claude"
          - "Where to begin"
      - icon: "screen"
        title: "Students who build"
        text: "They code with it and ship things."
        topics:
          - "Agent teams and automation"
          - "Skills, CLAUDE.md and context"
          - "Coding and connecting other tools"
          - "Design"
          - "Limits and price"
  wishes:
    heading: "What else you wished for"
    items:
      - { icon: "speech", text: "A Discord community" }
      - { icon: "bulb", text: "How do you get expertise?" }
      - { icon: "book", text: "Deep dives" }
      - { icon: "flag", text: "Focused events" }
      - { icon: "people", text: "Small groups" }
      - { icon: "share", text: "Connect with others" }
    note: "There were more wishes. We will work them into the upcoming events."

agenda:
  heading: "Agenda"
  text: "The plan of our first evening, as a template. Click a part to see how it works."
  date: "2026-12-22"
  offset: "+01:00"
  end: "22:00"
  now_label: "Now"
  items:
    - time: "17:00"
      icon: "door"
      label: "Doors open, name tags, networking"
      detail:
        lead: "Come any time in this hour."
        flow: true
        steps:
          - icon: "pin"
            title: "Reception, 1st floor"
            text: "Register there, then come up to the 36th floor."
          - icon: "tag"
            title: "Name tag"
            text: "Pick it up at the door, with your field notes."
          - icon: "pen"
            title: "Two pages, alone"
            text: "Your introduction in 20 seconds, and who you want to find tonight."
        notes: "Field notes, pages 2 and 3"
        pacman: true
    - time: "18:00"
      icon: "megaphone"
      label: "Welcome"
      detail:
        steps:
          - icon: "megaphone"
            title: "Welcome, 5 minutes"
            text: "Linda and Daniel open the evening."
          - icon: "building"
            title: "The host, 5 minutes"
            text: "A few words from our host, and housekeeping."
          - icon: "camera"
            title: "Pictures"
            text: "We take pictures. If you do not want to be in one, raise your hand or tell us."
    - time: "18:10"
      icon: "people"
      kind: "stage"
      label: "Round one: how you use Claude, in four groups"
      detail:
        groups:
          label: "Four groups, by what you do"
          items:
            - "Engineers"
            - "Founders and business"
            - "Study and research"
            - "Students who build"
          note: "Sit where you fit best."
        flow: true
        steps:
          - icon: "pen"
            title: "Alone, 2 minutes"
            text: "Write in your field notes first."
          - icon: "pair"
            title: "In pairs"
            text: "Tell one person."
          - icon: "people"
            title: "The whole group"
            text: "Collect it on the canvas of your table."
        questions:
          label: "The questions"
          items:
            - icon: "bulb"
              text: "Your best trick or setup"
            - icon: "alert"
              text: "What did not work"
            - icon: "tools"
              text: "The tools worth stealing"
        notes: "Field notes, pages 3 to 5"
    - time: "19:00"
      icon: "cup"
      label: "Networking break"
      detail:
        lead: "Twenty minutes with the whole room."
        pacman: true
        steps:
          - icon: "book"
            title: "One box per person"
            text: "Write down who you met, and one next step."
        notes: "Field notes, pages 8 and 9"
    - time: "19:20"
      icon: "people"
      kind: "stage"
      label: "Round two: new groups, formats and topics for next year"
      detail:
        groups:
          label: "New groups, by how you use Claude"
          items:
            - "I chat with it"
            - "I build with it"
            - "I run agents"
            - "I roll it out"
        questions:
          label: "The questions"
          items:
            - icon: "calendar"
              text: "Which formats would you come for?"
            - icon: "speech"
              text: "Which topics?"
            - icon: "share"
              text: "What do you need, and what can you give?"
        steps:
          - icon: "cards"
            title: "Two wall cards"
            text: "Write one ask and one offer."
        notes: "Field notes, pages 6 and 7"
    - time: "19:40"
      icon: "cup"
      label: "Networking break"
      detail:
        lead: "Twenty minutes with the whole room."
        steps:
          - icon: "cards"
            title: "Hang your two cards on the wall"
            text: "\"I am looking for\" and \"I can offer\"."
    - time: "20:00"
      icon: "mic"
      kind: "stage"
      label: "Every group presents"
      detail:
        lead: "Four groups, four minutes each."
        questions:
          label: "What each group brings"
          items:
            - icon: "star"
              text: "Their three best tips"
            - icon: "calendar"
              text: "The formats and topics they want"
            - icon: "question"
              text: "The question nobody could answer"
        notes: "Field notes, page 10"
    - time: "20:20"
      icon: "cup"
      label: "Networking break"
      detail:
        lead: "Twenty minutes with the whole room."
        flow: true
        steps:
          - icon: "eye"
            title: "Read the wall"
            text: "All asks and offers hang there now."
          - icon: "pen"
            title: "Sign a card"
            text: "Where you can help, or want an offer, write your name on it."
    - time: "20:40"
      icon: "calendar"
      kind: "stage"
      optional: true
      label: "Last part: your part in this community"
      detail:
        lead: "Optional. Everyone who wants to contribute comes together in one group."
        groups:
          label: "Only if we are many: we split by how you want to help"
          items:
            - "Host"
            - "Speak"
            - "Volunteer"
            - "Something else"
          note: "Want to help? Put your first name on the poster at the wall."
        questions:
          label: "What we talk about"
          items:
            - icon: "speech"
              text: "How could you contribute?"
            - icon: "share"
              text: "Who should meet whom?"
            - icon: "bulb"
              text: "Ideas for the next events"
    - time: "21:00"
      icon: "clock"
      open: true
      label: "Open end"
      detail:
        flow: true
        steps:
          - icon: "box-in"
            title: "Exit pass"
            text: "Drop it in the box at the exit."
          - icon: "book"
            title: "Field notes"
            text: "Keep them, and bring them to the next event."

pacman:
  title: "Stand like Pac-Man"
  alt: "Six dots stand in a circle with one gap. A seventh dot moves toward the gap."
  steps:
    - "Stand in an open circle and always leave a gap."
    - "Someone joins: say hello, and open a new gap."
    - "On your own: look for a gap. It is an invitation."
  credit: "The [Pac-Man rule](https://ericholscher.com/blog/2017/aug/2/pacman-rule-conferences/) is by Eric Holscher."

assets: "vienna-conversation"
resources:
  heading: "Handouts"
  text: "What lies on the tables and hangs on the wall. The field notes are free to copy for your own community."
  open_label: "Open"
  notes:
    - "The exit pass, the last page of the field notes and the second page of the practice canvas are not published here."
    - "The handouts and the deck are pictures of the printed pages, without a text layer. A screen reader cannot read them. The slides in the viewer have a description each."
  items:
    - icon: "clipboard"
      title: "Field notes"
      format: "A5, pages 1 to 11 of 12"
      file: "Claude-Conversation-Vienna_Field-Notes_v5.3_A5_Read_Pages-1-11.pdf"
      text: "Yours to keep. Your introduction in 20 seconds, your notes with a name behind every line, your ask, your offer, the people you met and a plan until January 21."
    - icon: "people"
      title: "Practice Canvas"
      format: "A3, page 1 of 2"
      file: "Claude-Conversation-Vienna_Practice-Canvas_v5.2_A3_Page-1.pdf"
      text: "One per station. What the groups know about working with Claude: what works, what does not, tools worth stealing and the three best tips."
    - icon: "speech"
      title: "Wall cards"
      format: "A4, two cards per sheet"
      file: "Claude-Conversation-Vienna_Wall-Cards_v1.2_A4_Two-Per-Sheet.pdf"
      text: "\"I am looking for\" and \"I can offer\". One card each, hung on the wall in the break at 19:40. Other guests sign an ask they can help with, or an offer they want to take up."
    - icon: "flag"
      title: "Wall poster"
      format: "A3"
      file: "Claude-Conversation-Vienna_Wall-Poster_v1.3_A3.pdf"
      text: "\"This community is looking for\": a room, a talk, a demo, a workshop, help on the evening, an event in your city, mentoring. Signing is optional."
    - icon: "megaphone"
      title: "Wall signs"
      format: "A4, 2 pages"
      file: "Claude-Conversation-Vienna_Wall-Signs_v1.2_A4.pdf"
      text: "\"Looking for\" and \"Offering\", with the four steps of the wall."

prompts:
  heading: "Prompt cards"
  text: "The cards that let your own Claude take you through the evening: one starter message, then one short card per part."
  label: "Prompt cards"

events:
  heading: "Conversation events"
  text: "Every Conversation in Austria, with pictures and slides once it is over."
  none: "No date yet. The first one can be yours."

open:
  heading: "Your idea, your structure"
  text: "This is how we run it today, not a rule. Another length, another group, another question, another language, another city: tell us your idea and we work it out together."

host:
  heading: "You want to host this format?"
  text: "Vienna, Linz, Graz or anywhere else in Austria: you bring the room, we help with the rest. It starts with a 15-minute call."
  call: "Book a call about hosting"
  guide: "What a host needs"

cities:
  heading: "In other cities"
  text: "Anthropic does not publish a definition of each format. These event pages show how other cities run it."
  items:
    - label: "Oslo"
      url: "https://luma.com/claude-326i"
    - label: "Zurich"
      url: "https://luma.com/claude-ycsc"
    - label: "Munich"
      url: "https://luma.com/claude-ic8e"
---
