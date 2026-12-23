---
title: "Leitfaden zur Meetup-Vorbereitung"
translationKey: "prep-guide"
layout: "prep-guide"
description: "So wird ein Claude Community Meetup in Wien vorbereitet: Zeitplan, Aufgabenverteilung, was wir von Ihnen brauchen und der Ablauf. Für Gastgeber und Vortragende."
kicker: "Für Gastgeber und Vortragende"
lead: "Wer was wann erledigt. Vom ersten Gespräch bis zum Abend des Meetups."
image_alt: "Grafik Claude Community Vienna Meetup: zwei Hände beim Abklatschen."

who:
  label: "Wer"
  host: "Sie"
  us: "Wir"
  speakers: "Vortragende"
  everyone: "Alle"

tools:
  heading: "Drei Orte, ein Meetup"
  text: "Danke, dass Sie die Claude Community Vienna unterstützen. Jeder Teil eines Meetups hat seinen eigenen Ort."
  items:
    - icon: "phone-call"
      title: "Ein Termin"
      text: "Um ein Meetup auszurichten oder mitzuveranstalten, buchen Sie einen Termin. Dort werden Datum, Location und die Details vereinbart."
      link: "booking"
      label: "Termin zum Gastgeben buchen"
    - icon: "clipboard"
      title: "Sessionize"
      text: "Vortragende reichen ihre Vorträge und Workshops auf Sessionize ein, auf Englisch oder Deutsch."
      link: "sessionize"
      label: "Auf Sessionize einreichen"
    - icon: "ticket"
      title: "Luma"
      text: "Die Meetups werden auf Luma veröffentlicht, dort erfolgt auch die Anmeldung."
      link: "luma"
      label: "Kalender auf Luma ansehen"

process:
  heading: "Der Zeitplan"
  text: "Zwei Monate vom ersten Gespräch bis zum Meetup. Bei jedem Schritt steht, wen er betrifft."
  steps:
    - icon: "calendar"
      when: "Zwei Monate vorher"
      title: "Termin und Location"
      paragraphs:
        - "Es beginnt mit einem Gespräch. Wir vereinbaren mit Ihnen einen Termin und eine Location."
        - "Wenn Sie keine Location haben, helfen wir bei der Suche."
      who: ["host", "us"]
    - icon: "mic"
      when: "Vier bis sechs Wochen vorher"
      title: "Thema und Vortragende"
      paragraphs:
        - "Vortragende reichen ihre Beiträge auf [Sessionize](https://sessionize.com/claude-community-vienna/) ein: einen Vortrag mit 20 bis 25 Minuten, einen Lightning Talk mit 10 Minuten oder eine Live-Demo, auf Englisch oder Deutsch."
        - "Wenn jemand aus Ihrem Unternehmen vortragen möchte, reicht er oder sie dort ebenfalls ein. Wenn Sie keine Vortragenden kennen, helfen wir."
      who: ["speakers", "us"]
    - icon: "image"
      when: "Drei bis vier Wochen vorher"
      title: "Eventseite und Grafiken"
      paragraphs:
        - "Wir veröffentlichen das Event auf Luma und erstellen die Grafiken."
        - "Bitte senden Sie uns, was unter „Was wir von Ihnen brauchen“ steht."
      who: ["us", "host"]
    - icon: "megaphone"
      when: "Ein bis zwei Wochen vorher"
      title: "Bekannt machen"
      paragraphs:
        - "Die Bewerbung startet ein bis zwei Wochen vor dem Meetup."
        - "Bitte teilen Sie die Luma-Seite mit Ihrem Team und Ihrem Netzwerk."
      who: ["host", "us"]
    - icon: "flag"
      when: "Der Meetup-Tag"
      title: "Der Abend"
      paragraphs:
        - "Einlass ist um 17:00, die Begrüßung beginnt um 18:00. Den ganzen [Ablauf](#agenda) finden Sie unten."
      who: ["everyone"]

roles:
  heading: "Wer was übernimmt"
  groups:
    - key: "host"
      title: "Der Gastgeber"
      items:
        - icon: "building"
          text: "Ein Raum für das Meetup, mit Fotos, damit wir prüfen können, ob er passt"
        - icon: "cup"
          text: "Essen und Getränke, wie vorab mit uns vereinbart"
        - icon: "share"
          text: "Die Luma-Seite und unsere Grafiken mit Ihrem Team und Ihrem Netzwerk teilen"
          note: "Bitte erstellen Sie keine eigenen Grafiken mit dem Namen oder Logo von Claude."
        - icon: "user"
          text: "Jemand aus Ihrem Unternehmen ist beim Meetup als Gastgeber vor Ort"
        - icon: "screen"
          text: "Optional: ein kurzer Slot, in dem Sie zeigen, wie Ihr Unternehmen Claude einsetzt, ohne Verkaufspräsentation"
    - key: "us"
      title: "Claude Community Vienna"
      items:
        - icon: "ticket"
          text: "Das Event auf Luma veröffentlichen und die Anmeldung verwalten"
        - icon: "image"
          text: "Die Grafiken zum Event"
        - icon: "megaphone"
          text: "Bewerbung über unsere Kanäle"
        - icon: "speech"
          text: "Begrüßung und Einführung in die Claude Community"
        - icon: "clipboard"
          text: "Vortragende und Beiträge, koordiniert über Sessionize"

needs:
  heading: "Was wir von Ihnen brauchen"
  text: "Drei bis vier Wochen vor dem Meetup, damit die Eventseite online gehen kann."
  items:
    - icon: "pin"
      text: "Die Adresse der Location und wie man hineinkommt"
    - icon: "people"
      text: "Wie viele Personen der Raum fasst"
    - icon: "phone-call"
      text: "Name und Telefonnummer der Ansprechperson am Tag des Meetups"

agenda:
  heading: "Der Ablauf"
  text: "Derselbe Abend wie bei den Meetups der AWS User Group Vienna."
  items:
    - time: "17:00 bis 17:55"
      minutes: 55
      icon: "door"
      label: "Einlass, Networking"
    - time: "17:55 bis 18:00"
      minutes: 5
      icon: "speech"
      label: "Kurze Einführung in die Claude Community"
      detail: "5 Minuten"
      kind: "stage"
    - time: "18:00 bis 18:05"
      minutes: 5
      icon: "people"
      label: "Wer ist im Raum"
      detail: "ein paar interaktive Fragen"
      kind: "stage"
    - time: "18:05 bis 18:10"
      minutes: 5
      icon: "screen"
      label: "Begrüßung durch den Gastgeber"
      detail: "5 Minuten"
      kind: "stage"
    - time: "18:10 bis 18:50"
      minutes: 40
      icon: "mic"
      label: "Vortrag 1"
      detail: "mit Fragen am Ende"
      kind: "stage"
    - time: "18:50 bis 19:10"
      minutes: 20
      icon: "cup"
      label: "Pause"
    - time: "19:10 bis 19:50"
      minutes: 40
      icon: "mic"
      label: "Vortrag 2"
      detail: "mit Fragen am Ende"
      kind: "stage"
    - time: "Ab 19:50"
      minutes: 40
      icon: "people"
      label: "Networking, open end"
  notes:
    - "Wir beginnen mit einer kurzen Einführung in die Community und ein paar Fragen an den Raum. Danach haben Sie fünf Minuten als Gastgeber, und die Vorträge beginnen. Alle Vortragenden geben auf Sessionize an, ob sie auf Englisch oder Deutsch vortragen."

contact:
  heading: "Fragen?"
  text: "Um das Gastgeben zu planen, buchen Sie einen Termin. Mit Fragen melden Sie sich bei einem von uns."
  booking_label: "Termin zum Gastgeben buchen"
  subject: "Frage: Claude Community Wien"
---
