# U11 Dachauer Land

3D-Fußballspiel und Trainer-App für die U11: Match, Duell zu zweit, Saison, Hallenturnier, Elfmeterschießen, 22 spielbare Übungen, Taktiktafel, Quiz und Trainingsplaner.

- Läuft offline, sobald sie einmal geöffnet wurde.
- Alle Daten (Spitznamen, Sterne, Saison) bleiben **nur auf dem jeweiligen Gerät**. Im Repository liegen keine persönlichen Daten.

## Auf den Home-Bildschirm

Einmalig GitHub Pages einschalten: Settings, Pages, Branch `main`, Ordner `/ (root)`, Save. Adresse danach: `https://<name>.github.io/u11-dachauer-land/`

- iPhone/iPad: in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- Android: in Chrome öffnen, Menü, „App installieren“

## Hohe Bälle, Ecken, Fouls

- „Pass“ tippen: flach. „Pass“ halten: hoher Ball, vom Flügel eine Flanke vors Tor
- Fliegt der Ball, „Kopfball“ drücken
- Angreifen von hinten kann ein Foul sein: Freistoß, im Strafraum Strafstoß. Karten gibt es nicht
- Freistoß: „Schuss“ mit gut halber Kraft fliegt über die Mauer

## Zu zweit an einem Gerät

- Handy oder Tablet: flach zwischen euch legen, jeder hat an seinem Ende Joystick und Knöpfe
- Tastatur: Spieler 1 mit W A S D und F G H, Spieler 2 mit Pfeilen und J K L (jeweils Pass, Schuss, Sprint)
- Zwei Controller: Knopf A oder Kreuz passt, B, X, Kreis oder Quadrat schießt, R1 oder R2 sprintet

## Aufgabe der Woche für alle

`aufgabe.json` auf GitHub bearbeiten (Stift-Symbol) und speichern. Alle Geräte zeigen die Aufgabe beim nächsten Öffnen mit Internet.

- `uebung`: Kürzel der Übung, leer lassen für keine Aufgabe
- `sterne`: 1 bis 3
- `woche`: bei jeder neuen Aufgabe ändern, zum Beispiel das Datum

Kürzel: `tore` (Dribbeltore), `rondo` (4 gegen 1 im Quadrat), `aufbau` (Spielaufbau von hinten), `eins` (1 gegen 1 auf zwei Tore), `doppel` (Doppelpass und Torschuss), `zwei1` (2 gegen 1 aufs Tor), `stellen` (Stellen und nach außen lenken), `drei` (3 gegen 3 auf vier Minitore), `torwart` (Fangen, aufstehen, anspielen), `slalom` (Slalom im Tempo), `abschirm` (Ball abschirmen), `passtore` (Pässe durch die Tore), `verlagern` (Seite wechseln), `flanke` (Flügel und Rückpass), `strafstoss` (Strafstoß-Duell), `konter` (Ball erobern und kontern), `jaeger` (Balljäger), `raus` (Torwart kommt raus), `hochpass` (Hoher Pass über die Kette), `kopfball` (Flanke und Kopfball), `ecke` (Ecken: kurz oder hoch), `freistoss` (Freistoß um die Mauer)

Eine Aufgabe, die auf einem Gerät unter „Training“ gesetzt wurde, geht dort vor.

## Ändern

1. Dateien ändern
2. `node build.js` ausführen: schreibt neue Prüfsummen in `sw.js`. Ohne diesen Schritt sehen installierte Apps die Änderung nicht. `aufgabe.json` braucht das nicht.
3. Hochladen

Die Spielfiguren stehen in `figur.js`, die Trikotfarben oben in `app.js` unter `KIT`.

## Fremde Bestandteile

three.js r128 (MIT, Hinweis in der Datei), Schriften Figtree und Saira Condensed (SIL Open Font License, Texte in `schrift/`).
