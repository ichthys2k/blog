---
title: "Vom gemalten Bild zur bewegten Schachfigur"
date: "2026-12-06"
excerpt: "Wie ich mit freier KI-Software zu Hause sechs Fabeltiere für ein 3D-Schach gebaut habe: vom Satz über das gemalte Bild bis zur Figur, die übers Brett läuft. Mit Demo zum Selberdrehen."
image: "/blog/fabeltiere/brett.jpg"
---
Im 3D-Schach von [Brett & Blatt](https://spiele.lipponer.de) spielen jetzt Tiere mit: ein Löwe als König, ein Schwan als Dame, ein Bär mit Turmschild, ein Fuchs als Herold, ein Pferd als Ritter und ein Igel als Knappe. Sie laufen übers Brett, der Springer springt wirklich, und wer geschlagen wird, fällt um.

<video src="/blog/fabeltiere/kampf.mp4" poster="/blog/fabeltiere/kampf.jpg" autoplay loop muted playsinline controls aria-label="Die Fabeltiere im 3D-Schach: Figuren laufen, springen und kämpfen" style="width:100%;border-radius:10px;margin:1.5rem 0"></video>

Das Besondere daran: Ich habe diese Figuren nicht modelliert und nicht gezeichnet. Sie sind aus Beschreibungen entstanden, auf dem Rechner bei mir zu Hause, ohne einen einzigen bezahlten KI-Dienst. Wie das geht, erkläre ich hier Schritt für Schritt, am Beispiel des Löwen. Ein Vorwissen über 3D oder künstliche Intelligenz braucht es nicht.

## Schritt 1: Die Idee in Worten

Am Anfang steht keine Zeichnung, sondern ein Satz. Sinngemäß: „Ein Löwe als König, aufrecht stehend, im hellen Gewand mit Hermelinkragen und goldener Krone, auf einem runden Sockel, als bemalte Schachfigur.“ (Die echten Beschreibungen sind länger und auf Englisch.)

Ein Kniff dabei: Man sagt nur, was man *sehen* will. Schreibt man „ohne Schatten“, malt die KI gern gerade einen Schatten hinein. Verneinungen versteht sie schlecht.

## Schritt 2: Eine KI malt Vorschläge

Ein Bildprogramm mit künstlicher Intelligenz macht aus dem Satz ein Bild. Es hat aus sehr vielen Bildern gelernt, wie Löwen, Kronen und Gewänder aussehen, und malt daraus etwas Neues. Ein Bild dauert auf einer normalen Grafikkarte nur Sekunden. Darum gab es für jede Figur sechs Vorschläge, und ich habe den schönsten ausgesucht.

![Sechs Vorschläge für den König](/blog/fabeltiere/vorschlaege.jpg)

Der knallgrüne Hintergrund ist Absicht: So lässt sich die Figur danach sauber ausschneiden.

Verwendet habe ich FLUX.2 klein, ein freies Bildmodell, das in der Software ComfyUI läuft.

## Schritt 3: Aus dem flachen Bild wird eine Form

Jetzt kommt der erstaunlichste Schritt. Eine zweite KI (TRELLIS.2, ebenfalls frei) schaut das Bild an und schätzt, wie die Figur rundherum aussieht, auch hinten, wo sie auf dem Bild gar nicht zu sehen war. Heraus kommt eine Hülle aus vielen kleinen Dreiecken, wie ein Drahtgitter, das man mit Ton bespannt.

![Links die reine Form, rechts die Rückseite mit Farbe](/blog/fabeltiere/clay.webp)
![Die bemalte Figur von hinten](/blog/fabeltiere/tex-back.webp)

Das dauert etwa eine Minute, dabei ist die Grafikkarte fast voll ausgelastet.

## Schritt 4: Bemalen und schlank machen

Die Farben aus dem Bild werden wie ein Abziehbild auf die Hülle gelegt. Danach wird das Modell vereinfacht: Statt Hunderttausender Dreiecke reichen etwa 10.000, damit auch ein Handy die Figur flüssig zeigt. Jede Figur ist am Ende rund 650 Kilobyte groß, ungefähr ein Handyfoto.

![Die bemalte Figur](/blog/fabeltiere/tex.webp)

## Schritt 5: Zerlegen wie eine Gliederpuppe

Damit sich die Figur bewegen kann, wird sie im 3D-Programm Blender in feste Teile geschnitten, wie bei einer Holz-Gliederpuppe: Kopf, Körper, zwei Arme und zwei Füße bekommen je ein Gelenk. Der Sockel ist ein eigenes Teil und wird nie bewegt. Die Füße laufen auf ihm und dürfen sich lösen, der Sockel bleibt stehen.

![Die Figur in farbige Teile zerlegt](/blog/fabeltiere/parts.webp)

Profis lassen die „Haut“ sonst weich mit den Knochen mitgehen. Das klappte hier nicht, weil die Hülle der KI nicht überall geschlossen ist. Die Gliederpuppe ist einfacher und hält.

## Schritt 6: Bewegungen festlegen

Für jede Bewegung werden nur wenige Haltungen bestimmt, etwa „Arm oben“, „Arm vorn“, „Arm unten“. Das Programm rechnet die Zwischenbilder selbst aus, wie beim Daumenkino. Jede Figur kann dieselben neun kurzen Szenen, damit das Spiel sie alle gleich ansteuern kann: stehen, laufen, springen, schlagen, mit der Waffe zuschlagen (Zepter, Schild oder Stab), getroffen werden, fallen, jubeln und den Kopf schütteln.

![Der Bär schlägt mit dem Schild zu](/blog/fabeltiere/strip-weapon.webp)
![Der Igel wird geschlagen und fällt, der Sockel bleibt stehen](/blog/fabeltiere/strip-death.webp)

## Schritt 7: Eine Farbe für jede Seite

Im Schach braucht jede Seite ihre Farbe. Darum sind Gewand und Sockel im Modell als eigene „Stoffe“ markiert. Das Spiel färbt nur diese beiden um, Fell, Gesicht und Gold bleiben, wie sie gemalt sind. So geht es sogar mit vier Spielern.

![Derselbe Löwe in vier Teamfarben](/blog/fabeltiere/teamfarben.jpg)

## Schritt 8: Aufs Brett

Zum Schluss kommen die sechs Figuren ins Spiel. Zieht man, läuft die Figur übers Brett, der Springer springt, und wer schlägt, holt aus.

![Alle sechs Fabeltiere](/blog/fabeltiere/sechs-figuren.jpg)

Nicht alles klappte gleich. Der erste Bär zerriss beim Bewegen, weil sein dünner Schild nur ein hauchdünnes Blatt war. Mit einem dicken Schild im neuen Bild hielt er. Bei zwei Figuren blitzt beim Schwingen noch ein winziger Splitter auf, der Bär ist etwas gedrungener als die anderen. Dafür ist alles in der Praxis ausprobiert.

## Zum Selberdrehen

Hier sind alle sechs Figuren zum Ausprobieren: Ziehe die Figur mit Maus oder Finger herum, wähle eine Bewegung und wechsle die Teamfarbe.

<iframe src="/blog/fabeltiere-demo/" title="Die sechs Fabeltiere zum Drehen und Bewegen" loading="lazy"></iframe>

[Demo in eigenem Fenster öffnen](/blog/fabeltiere-demo/)

## Was daran bemerkenswert ist

- **Es läuft zu Hause.** Alles geschah auf einer normalen Spielegrafikkarte mit 12 GB, nichts ging an einen Cloud-Dienst. Der Strom kostet pro Figur wenige Cent.
- **Es ist frei.** Die verwendeten Programme stehen unter Apache- und MIT-Lizenz, die Figuren unter CC BY-SA 4.0. Wer will, darf sie weiterverwenden.
- **Der Mensch entscheidet.** Die KI liefert Vorschläge, aber Auswahl, Besetzung und die Feinarbeit an den Bewegungen waren Handarbeit.

Ausprobieren kannst du es auf [spiele.lipponer.de](https://spiele.lipponer.de): Schach öffnen, die Fabeltiere stehen von Haus aus auf dem Brett. Unter Optionen › Figuren lässt sich auf flaches Brett oder auf die älteren Monster umschalten. 

*Werkzeuge: ComfyUI mit FLUX.2 klein (Bild, Apache 2.0) und TRELLIS.2 (Form, MIT), Blender (Teile und Bewegungen).*
