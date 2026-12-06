---
title: "Meine KI-Treppe, Teil 1: Besser fragen – Absicht statt Einzelanweisungen"
date: "2026-11-22"
excerpt: "Du brauchst kein kompliziertes Setup, um mit KI besser zu arbeiten. Die erste Stufe kostet nichts und dauert 15 Minuten: der KI sagen, was du eigentlich willst. Sogar Anthropic rät inzwischen, alte Prompt-Tricks abzulegen."
image: "/blog/sym-automat-kollegin.png"
---

![Links ein Fahrkartenautomat mit Knöpfen, rechts zwei Personen mit einer Sprechblase: Für wen ist es? Wozu brauche ich es? Woran hakt es?](/blog/sym-automat-kollegin.png)

## Stufe 1 der Treppe

Im [Überblick zur Reihe](/blog/ki-treppe-0-wie-ich-mit-ki-arbeite/) habe ich die Treppe vorgestellt, über die wir Stufe für Stufe zu einer guten Arbeitsweise mit KI kommen. Heute geht es um die erste Stufe. Sie braucht keine Installation, kein Abo und keine Technik. Nur eine andere Art zu fragen.

## Das Problem: Wir reden mit der KI wie mit einem Automaten

Viele schreiben der KI so, wie man einen Fahrkartenautomaten bedient: Knopf für Knopf. „Schreibe zehn Aufgaben. Nummeriere sie. Füge Lösungen hinzu.“ Andere haben sich Zaubersprüche angewöhnt, die irgendwo im Netz empfohlen wurden: „Denke gründlich nach“ oder „Gehe Schritt für Schritt vor“.

Das Ergebnis ist dann oft korrekt, aber beliebig. Die KI tut, was da steht, und weiß nicht, wofür.

## Die Idee: Schreib wie an eine neue Kollegin

Stell dir vor, eine neue Kollegin soll dir ein Übungsblatt vorbereiten. Du würdest ihr nicht diktieren, wie sie die Aufgaben nummeriert. Du würdest ihr sagen, **für wen** das Blatt ist, **wozu** du es brauchst und **woran es hakt**. Den Rest traust du ihr zu, und wenn etwas nicht passt, sagst du es.

Genau so funktionieren gute KI-Modelle heute am besten.

## Das sagt inzwischen auch Anthropic selbst

Mitte November hat Anthropic, die Firma hinter Claude, einen Leitfaden veröffentlicht, welche Prompt-Gewohnheiten man beim aktuellen Modell ablegen sollte. [The Decoder hat ihn auf Deutsch zusammengefasst](https://the-decoder.de/anthropic-erklaert-welche-prompting-gewohnheiten-nutzer-bei-claude-opus-5-5-ablegen-sollten/). Die wichtigsten Punkte, in meinen Worten:

**Das kannst du weglassen:**

- **Denk-Floskeln** wie „denke gründlich nach“. Das Modell entscheidet selbst, wie viel es nachdenken muss. Ohne den Zusatz kommt die Antwort laut Anthropic schneller, ohne schlechter zu werden.
- **Kleinschrittige Anweisungen.** Beschreib lieber das Ziel als jeden einzelnen Schritt.
- **Abtippen.** Tabellen und Diagramme musst du nicht abschreiben. Häng sie einfach als Bild oder Datei an.
- **Vage Verbote** wie „nicht so langweilig“. Damit kann die KI wenig anfangen.

**Das hilft stattdessen:**

- **Alles in eine Nachricht:** das Ziel, das gewünschte Format und wann die KI nachfragen soll.
- **Direkt das Endergebnis verlangen.** Wer ein fertiges Arbeitsblatt braucht, fragt nach dem fertigen Arbeitsblatt, nicht erst nach einer Gliederung.
- **Konkret benennen, was du nicht willst:** statt „nicht so langweilig“ lieber „keine Lückentexte, keine Multiple-Choice-Fragen“.

Wichtig: Diese Aussagen stammen von Anthropic selbst und sind nicht unabhängig geprüft. Meine Erfahrung deckt sich aber damit, und im Kern gilt das auch für andere aktuelle Modelle wie ChatGPT oder Gemini.

## So sieht das bei mir aus

**Vorher, kleinschrittig:**

> Schreibe 10 Aufgaben zur Bruchaddition. Nummeriere sie. Füge Lösungen hinzu.

**Nachher, mit Absicht:**

> Meine 6c schreibt in zwei Wochen die Klassenarbeit zur Bruchrechnung. Viele haben noch Mühe mit ungleichnamigen Brüchen. Ich brauche ein Übungsblatt für eine Schulstunde, mit dem sie das selbstständig festigen können, mit Lösungsblatt zum Selbstkontrollieren. In der Klasse sind Haupt- und Realschüler, also bitte Basis- und Plus-Aufgaben kennzeichnen. Wenn dir etwas Wichtiges fehlt, frag nach, bevor du loslegst.

Der zweite Auftrag ist länger, aber er spart Zeit: Das Ergebnis passt meistens schon beim ersten Mal, und ich muss weniger nachbessern.

**Und wenn du Schüler bist?** Dasselbe Prinzip hilft beim Lernen. Statt „Erkläre Photosynthese“ zum Beispiel:

> Ich bin in der 7. Klasse und schreibe am Freitag einen Bio-Test über Photosynthese. Die Formel verstehe ich nicht richtig. Erkläre sie mir einfach, mit einem Vergleich aus dem Alltag, und stell mir danach fünf Übungsfragen. Verrate die Lösungen erst, wenn ich geantwortet habe.

So macht die KI nicht deine Hausaufgaben, sondern übt mit dir.

## Die vier Zutaten eines guten Auftrags

1. **Ziel und Zweck:** Was soll am Ende entstehen, und wofür brauchst du es?
2. **Rahmen:** Für wen ist es? Klasse, Vorwissen, Schwierigkeiten, Zeit.
3. **Format:** Arbeitsblatt, Tabelle, Elternbrief, Folien? Wie lang?
4. **Wann nachfragen:** „Wenn dir etwas fehlt, frag nach.“ Dieser eine Satz verhindert viele Fehlschüsse.

![Vier Karten: Ziel und Zweck, Rahmen, Format, Wann nachfragen](/blog/sym-vier-zutaten.png)

## In 15 Minuten ausprobieren

- [ ] Nimm eine echte Aufgabe aus deiner Woche: ein Übungsblatt, eine wichtige E-Mail, Lernstoff für einen Test oder die Einladung zum Vereinsfest.
- [ ] Schreib den Auftrag einmal so, wie du es bisher getan hättest, und schick ihn ab.
- [ ] Öffne einen **neuen Chat** und schreib denselben Auftrag mit den vier Zutaten.
- [ ] Vergleich die beiden Ergebnisse. Welches würdest du eher einsetzen?

## Stolperfallen, in die ich selbst getappt bin

- **Ein Chat für alles.** Lange Gespräche werden unübersichtlich, auch für die KI. Für jede neue Aufgabe einen neuen Chat beginnen.
- **Perfektion beim ersten Mal erwarten.** Der erste Entwurf ist ein Entwurf. Sag konkret, was dir nicht passt, und lass nachbessern.
- **Nicht prüfen.** Die KI kann sich verrechnen oder etwas erfinden. Was du einsetzt, verantwortest du.

## Was du nicht hochlädst

- **Keine persönlichen Daten anderer Menschen:** keine Namen, Adressen, Noten oder Gesundheitsangaben. Lehrkräfte schreiben höchstens Initialen statt Schülernamen.
- **Vorsicht bei fremden Texten:** Was andere geschrieben haben, gehört ihnen. Lehrkräfte dürfen zum Beispiel keine eingescannten Schulbuchseiten hochladen; die Ausnahme im Urheberrecht für den Unterricht deckt das nicht.
- **Unproblematisch:** eigene Texte und freie Materialien.

## Ein Begriff erklärt: Prompt

Ein **Prompt** ist einfach der Auftrag, den du der KI schreibst. Das Wort klingt technisch, gemeint ist aber nichts anderes als eine gute Arbeitsanweisung, wie du sie auch einem Menschen geben würdest.

## Kleiner Extra-Tipp für Claude und Google Antigravity

In Claude und in Google Antigravity kannst du einstellen, wie viel Aufwand das Modell betreiben soll. Für Claude sagt Anthropic: Die mittlere Stufe ist ein guter Startpunkt. Höher stellen lohnt sich erst, wenn ein Ergebnis wirklich nicht reicht.

## Wo stehst du jetzt?

![Die KI-Treppe, Stufe 1 „Besser fragen“ ist markiert](/blog/ki-treppe-1.png)

0. [Wie ich mit KI arbeite und warum du nicht alles davon brauchst](/blog/ki-treppe-0-wie-ich-mit-ki-arbeite/)
1. **Besser fragen** ← hier bist du jetzt
2. [Raus aus dem Browser](/blog/ki-treppe-2-raus-aus-dem-browser/)
3. [Spielregeln aufschreiben](/blog/ki-treppe-3-spielregeln-aufschreiben/)
4. [Ordnung, die die KI versteht](/blog/ki-treppe-4-ordnung-die-die-ki-versteht/)
5. [Einmal erklären, immer wieder nutzen](/blog/ki-treppe-5-einmal-erklaeren-immer-nutzen/)
6. [Für Neugierige: mein komplettes System](/blog/ki-treppe-6-mein-komplettes-system/)
7. [Zum Ausdrucken: alle Übungen auf einem Arbeitsblatt](/blog/ki-treppe-arbeitsblatt/)

Im nächsten Teil installieren wir ein KI-Programm auf dem Computer und geben ihm einen Testordner. Bis dahin: Probier die vier Zutaten bei deiner nächsten Aufgabe aus und schreib mir gern, wie es gelaufen ist.
