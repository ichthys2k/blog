---
title: "Meine KI-Treppe, Teil 2: Raus aus dem Browser – die KI bekommt einen eigenen Ordner"
date: "2026-11-25"
excerpt: "Im Browser-Chat kopierst du ständig hin und her. Ein KI-Programm auf dem Computer kann direkt in einem Ordner arbeiten, Dateien lesen und neue anlegen. So richtest du dir in 20 Minuten eine sichere Testumgebung ein."
image: "/blog/sym-telefon-schreibtisch.png"
---

![Links ein Smartphone mit Chatblasen, rechts ein Schreibtisch mit den Ordnern Material und Entwürfe](/blog/sym-telefon-schreibtisch.png)

## Stufe 2 der Treppe

In [Teil 1](/blog/ki-treppe-1-besser-fragen/) ging es darum, besser zu fragen. Heute machen wir den ersten Schritt aus dem Browser heraus: Die KI bekommt einen eigenen Arbeitsplatz auf deinem Computer.

## Das Problem: Kopieren, Einfügen, Herunterladen, Umbenennen

Wer mit KI im Browser arbeitet, kennt das: Text aus einem Dokument kopieren, in den Chat einfügen, Antwort kopieren, in Word einfügen, formatieren, speichern. Bei jeder Änderung wieder von vorn. Und nach einer Woche findest du den guten Entwurf von Dienstag nicht mehr, weil er irgendwo in einem alten Chat steckt.

## Die Idee: Ein Schreibtisch statt eines Telefonats

Ein Chat im Browser ist wie ein Telefonat: Du erzählst, die KI antwortet, und alles, was sie wissen soll, musst du ihr vorlesen. Ein KI-Programm auf dem Computer ist eher wie eine Assistenz, der du einen eigenen Schreibtisch gibst. Sie kann die Unterlagen darauf selbst lesen und legt ihre Ergebnisse in eine Ablage, wo du sie wiederfindest.

Wichtig dabei: **Du bestimmst, welcher Schreibtisch das ist.** Die KI bekommt nicht deinen ganzen Computer, sondern genau einen Ordner.

## Welches Programm?

Ich stelle hier zwei vor, die ich selbst nutze:

- **Claude** (von Anthropic) hat eine Desktop-App, in der du einen Ordner freigeben kannst, in dem die KI dann arbeitet.
- **Google Antigravity** ist ein Programm von Google, das eigentlich fürs Programmieren gedacht ist, aber genauso gut mit ganz normalen Textdateien umgehen kann. Du öffnest dort einfach einen Ordner.

Beide gibt es zum Ausprobieren ohne Kosten. Was im Gratis-Tarif genau enthalten ist, ändert sich allerdings regelmäßig. Schau deshalb beim Anbieter nach, bevor du dich festlegst. Für den Einstieg ist es egal, welches du nimmst: Die Schritte unten funktionieren mit beiden.

## So sieht das bei mir aus

Mein allererster Testordner sah so aus:

```
KI-Werkstatt/
├── Material/      ← was ich der KI gebe
└── Entwürfe/      ← was die KI für mich erstellt
```

In „Material“ lag ein Arbeitsblatt, das ich selbst geschrieben hatte. Mein erster Auftrag war: „Lies mein Arbeitsblatt im Ordner Material. Schreibe dazu ein Lösungsblatt und speichere es im Ordner Entwürfe.“ Ein paar Sekunden später lag da eine neue Datei. Das war der Moment, in dem ich verstanden habe, wie viel Kopierarbeit ich mir sparen kann.

## In 20 Minuten ausprobieren

- [ ] Eines der beiden Programme herunterladen, installieren und anmelden.
- [ ] In den Einstellungen nachsehen, ob deine Gespräche zum Training der KI verwendet werden dürfen, und das bei Bedarf ausschalten.
- [ ] Auf dem Computer einen Ordner **KI-Werkstatt** anlegen, darin **Material** und **Entwürfe**.
- [ ] Ein eigenes, unkritisches Dokument in „Material“ legen: einen selbst geschriebenen Text, ein Rezept, eine Einladung.
- [ ] Im Programm genau diesen Ordner freigeben bzw. öffnen.
- [ ] Fragen: „Welche Dateien siehst du in diesem Ordner?“
- [ ] Einen ersten Auftrag geben, zum Beispiel: „Mach aus meinem Text eine kürzere Fassung und speichere sie in Entwürfe.“

## Stolperfallen, in die ich selbst getappt bin

- **Zu großer Ordner.** Gib der KI am Anfang nicht deinen ganzen Dokumente-Ordner. Ein kleiner Testordner ist übersichtlich und sicher.
- **Die KI fragt nach Erlaubnis.** Beide Programme fragen oft nach, bevor sie eine Datei anlegen oder ändern. Das ist gut so. Lies kurz, was sie vorhat, und bestätige dann.
- **Komische Dateiendung.** Neue Dateien enden oft auf **.md**. Das ist einfacher Text, mehr dazu in Teil 4. Wenn du eine Word-Datei brauchst, sag einfach: „Mach daraus zusätzlich eine Word-Datei.“
- **Schul- oder Firmenrechner.** Dort sind Installationen oft gesperrt. Dann probiere es zu Hause aus, aber nur mit Testdaten.

## Was du nicht in den Ordner legst

- **Keine persönlichen Daten anderer Menschen:** keine Namenslisten, Noten, Adressen oder Gesundheitsangaben. Lehrkräfte arbeiten höchstens mit Initialen.
- **Vorsicht bei fremden Texten:** Eingescannte Schulbuchseiten gehören nicht hinein; die Ausnahme im Urheberrecht für den Unterricht deckt das nicht.
- **Unproblematisch:** eigene Texte und freie Materialien.

## Ein Begriff erklärt: Agent

Ein **Chatbot** antwortet im Gespräch. Ein **Agent** kann selbst etwas tun: Dateien öffnen, lesen, anlegen und mehrere Schritte hintereinander erledigen. Genau das passiert, wenn du der KI einen Ordner gibst. Der Unterschied ist ungefähr wie zwischen einer Auskunft am Telefon und einer Assistenz, die ins Büro kommt und die Ablage macht.

## Wo stehst du jetzt?

![Die KI-Treppe, Stufe 2 „Eigener Ordner“ ist markiert](/blog/ki-treppe-2.png)

0. [Wie ich mit KI arbeite und warum du nicht alles davon brauchst](/blog/ki-treppe-0-wie-ich-mit-ki-arbeite/)
1. [Besser fragen](/blog/ki-treppe-1-besser-fragen/)
2. **Raus aus dem Browser** ← hier bist du jetzt
3. [Spielregeln aufschreiben](/blog/ki-treppe-3-spielregeln-aufschreiben/)
4. [Ordnung, die die KI versteht](/blog/ki-treppe-4-ordnung-die-die-ki-versteht/)
5. [Einmal erklären, immer wieder nutzen](/blog/ki-treppe-5-einmal-erklaeren-immer-nutzen/)
6. [Für Neugierige: mein komplettes System](/blog/ki-treppe-6-mein-komplettes-system/)
7. [Zum Ausdrucken: alle Übungen auf einem Arbeitsblatt](/blog/ki-treppe-arbeitsblatt/)

Im nächsten Teil schreiben wir der KI einmal unsere Regeln auf, damit wir sie nicht in jedem Gespräch wiederholen müssen.
