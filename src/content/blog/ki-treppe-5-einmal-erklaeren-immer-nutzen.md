---
title: "Meine KI-Treppe, Teil 5: Einmal erklären, immer wieder nutzen"
date: "2026-12-06"
excerpt: "Elternbrief, Arbeitsblatt, Protokoll: Manche Aufgaben kommen immer wieder. Statt sie jedes Mal neu zu erklären, schreibst du sie einmal als Anleitung auf. So baust du deine erste Vorlage."
image: "/blog/sym-rezept.png"
---

![Eine Rezeptkarte „Vorlage: Elternbrief“, aus der mehrere fertige Elternbriefe entstehen](/blog/sym-rezept.png)

## Stufe 5 der Treppe

In [Teil 4](/blog/ki-treppe-4-ordnung-die-die-ki-versteht/) hast du Ordnung in deinen Ordner gebracht. Heute geht es um Aufgaben, die immer wiederkommen, und wie du sie der KI ein für alle Mal erklärst.

## Das Problem: Der gute Auftrag ist weg

Du hast endlich einen Auftrag formuliert, mit dem das Arbeitsblatt richtig gut geworden ist. Zwei Wochen später brauchst du das nächste und weißt nicht mehr genau, was du damals geschrieben hast. Also fängst du wieder von vorn an.

## Die Idee: Ein Rezept statt jedes Mal neu zu kochen

Wer ein Gericht oft kocht, schreibt sich irgendwann das Rezept auf. Dann gelingt es jedes Mal gleich, und man kann es sogar jemand anderem in die Hand drücken.

Genau das machst du für die KI: Für jede wiederkehrende Aufgabe schreibst du eine kurze Anleitung in eine Textdatei. Wenn du die Aufgabe brauchst, sagst du nur noch: „Mach das nach der Anleitung.“

## Unterschied zur Regeldatei

- Die **Regeldatei** aus Teil 3 gilt **immer**: wer du bist, was tabu ist, wohin Dateien kommen.
- Eine **Vorlage** gilt für **eine bestimmte Aufgabe**: wie ein Elternbrief aufgebaut ist, wie ein Arbeitsblatt aussieht, wie ein Protokoll gegliedert wird.

In Claude heißen solche Anleitungen **Skills**, andere Programme nennen sie ähnlich. Der einfachste Weg funktioniert aber überall: ein Ordner **Vorlagen** mit einer Textdatei pro Aufgabe.

## So sieht das bei mir aus

Ich habe Anleitungen für alles, was regelmäßig anfällt: eine Unterrichtsstunde planen, eine Projektplanung anlegen, eine Andacht vorbereiten, eine Mail schreiben. Eine einfache Vorlage für einen Elternbrief könnte so aussehen:

```
# Vorlage: Elternbrief

Zweck: Eltern kurz und freundlich über einen Termin
oder eine Aktion informieren.

Aufbau:
1. Anrede: „Liebe Eltern der Klasse …“
2. Worum geht es? (ein Satz)
3. Wann, wo, was mitbringen? (als kurze Liste)
4. Bei Fragen: Kontaktweg
5. Gruß

Stil: freundlich, einfache Sprache, höchstens eine halbe Seite.
Am Ende einen Abschnitt zum Abtrennen, falls eine
Rückmeldung nötig ist.
```

Der Auftrag lautet dann nur noch: „Schreib einen Elternbrief nach Vorlagen/elternbrief.md: Wandertag am 15. Mai, Treffpunkt 8 Uhr am Bahnhof, Rucksack mit Vesper.“

Für den Verein wäre es die Vorlage „Protokoll“, für Schülerinnen und Schüler zum Beispiel „Lernzettel“: „Fasse ein Thema auf einer Seite zusammen, mit den fünf wichtigsten Begriffen und drei Übungsfragen.“

## Wie entsteht eine gute Vorlage?

Am leichtesten aus einem Ergebnis, mit dem du zufrieden warst:

1. Ein Ergebnis gelingt dir richtig gut.
2. Du sagst der KI: „Schreib mir aus diesem Gespräch eine Anleitung, damit du das nächste Mal genauso vorgehst. Speichere sie in Vorlagen.“
3. Du liest die Anleitung, kürzt sie und ergänzt, was dir wichtig ist.

## In 15 Minuten ausprobieren

- [ ] In der KI-Werkstatt einen Ordner **Vorlagen** anlegen.
- [ ] Eine Aufgabe auswählen, die bei dir oft vorkommt.
- [ ] Die Aufgabe einmal mit der KI erledigen, bis das Ergebnis gut ist.
- [ ] Die KI bitten, daraus eine Vorlage zu schreiben, und sie selbst überarbeiten.
- [ ] Testen: neuer Chat, nur noch „nach Vorlage …“ plus die neuen Angaben.

## Stolperfallen, in die ich selbst getappt bin

- **Zu viele Vorlagen auf einmal.** Fang mit einer an. Die zweite schreibst du, wenn du eine Aufgabe zum dritten Mal erklärst.
- **Zu starre Vorlagen.** Eine Vorlage soll den Rahmen geben, nicht jedes Wort festlegen. Lass der KI Spielraum, sonst klingt alles gleich.
- **Vorlagen nicht pflegen.** Wenn dir an einem Ergebnis immer wieder dasselbe nicht gefällt, gehört die Korrektur in die Vorlage, nicht nur in den Chat.

## Was du nicht hineinschreibst

Vorlagen beschreiben Abläufe, keine Personen. Keine echten Namen, Adressen oder sonstigen persönlichen Daten, auch nicht als Beispiel.

## Ein Begriff erklärt: Halluzination

Manchmal erfindet eine KI etwas, das überzeugend klingt, aber falsch ist: eine Quelle, eine Zahl, ein Zitat. Das nennt man **Halluzination**. Gute Modelle tun das seltener als früher, aber es passiert. Eine gute Vorlage kann vorbeugen, etwa mit der Zeile: „Wenn du dir bei einer Angabe nicht sicher bist, schreib das dazu.“ Prüfen musst du trotzdem selbst.

## Wo stehst du jetzt?

![Die KI-Treppe, Stufe 5 „Vorlagen“ ist markiert](/blog/ki-treppe-5.png)

0. [Wie ich mit KI arbeite und warum du nicht alles davon brauchst](/blog/ki-treppe-0-wie-ich-mit-ki-arbeite/)
1. [Besser fragen](/blog/ki-treppe-1-besser-fragen/)
2. [Raus aus dem Browser](/blog/ki-treppe-2-raus-aus-dem-browser/)
3. [Spielregeln aufschreiben](/blog/ki-treppe-3-spielregeln-aufschreiben/)
4. [Ordnung, die die KI versteht](/blog/ki-treppe-4-ordnung-die-die-ki-versteht/)
5. **Einmal erklären, immer wieder nutzen** ← hier bist du jetzt
6. [Für Neugierige: mein komplettes System](/blog/ki-treppe-6-mein-komplettes-system/)
7. [Zum Ausdrucken: alle Übungen auf einem Arbeitsblatt](/blog/ki-treppe-arbeitsblatt/)

Wenn du bis hierher gekommen bist, hast du eine solide Arbeitsweise mit KI, die vielen anderen voraus ist. Im letzten Teil zeige ich, wie das bei mir nach zwei Jahren aussieht, ausdrücklich als Ausblick und nicht als Pflicht.
