---
title: "Todo.txt WebApp: Minimalistische & flexible Aufgabenverwaltung"
date: "2026-06-06"
excerpt: "Einfach, flexibel und zukunftssicher: Meine neue Todo.txt WebApp synchronisiert sich nahtlos mit Microsoft OneDrive oder läuft komplett lokal im Browser."
---

![Todo.txt WebApp](/blog/blog/3.png)

Manchmal sind die einfachsten Lösungen die besten. Auf der Suche nach einer Aufgabenverwaltung, die plattformunabhängig, langlebig und ohne proprietäre Cloud-Dienste auskommt, bin ich auf das bewährte **todo.txt**-Konzept gestoßen. 

Da mir bestehende Clients oft zu klobig oder nicht mobilfreundlich genug waren, habe ich eine eigene Lösung gebaut: die **[Todo.txt WebApp](https://www.lipponer.de/2do/)**!

### Was ist das todo.txt-Format?
Das Prinzip ist genial einfach: Deine gesamte To-Do-Liste ist eine schlichte, lesbare Textdatei (`todo.txt`). Keine Datenbank, kein XML, kein proprietäres Format. Jede Zeile steht für eine Aufgabe. Mit einfachen Regeln kannst du Prioritäten, Projekte und Kontexte definieren:
* `(A)` für höchste Priorität
* `+Schule` für ein Projekt
* `@Computer` für einen Kontext (Ort/Gerät)
* `x` am Anfang markiert eine erledigte Aufgabe

### Die Features im Überblick

* **Nahtlose OneDrive-Synchronisation**: Du kannst dich einfach mit deinem Microsoft-Konto anmelden. Die App liest und schreibt direkt deine `todo.txt` in deinem OneDrive. So hast du deine Aufgaben auf all deinen Geräten synchronisiert.
* **Komplett lokaler Modus**: Du möchtest deine Daten nicht in der Cloud speichern? Kein Problem! Die App läuft auf Wunsch zu 100 % lokal im Browser und sichert deine Aufgaben im lokalen Speicher.
* **Modernes & Reaktives Design**: Die Benutzeroberfläche ist minimalistisch, übersichtlich und unterstützt natürlich einen Dark Mode sowie Light Mode.
* **Offline-fähig & als App installierbar**: Dank der Umsetzung als Progressive Web App (PWA) / Trusted Web Activity (TWA) kannst du die Seite direkt auf deinem Smartphone installieren.

![Todo.txt Screenshot](/blog/blog/todotxt.png)

### Ausprobieren & Feedback
Die App ist komplett kostenlos und quelloffen nutzbar. Probier sie gerne aus:
👉 **[Hier geht's zur Todo.txt WebApp](https://www.lipponer.de/2do/)**

Ich freue mich riesig über Feedback, Verbesserungsvorschläge oder Wünsche für neue Features!
