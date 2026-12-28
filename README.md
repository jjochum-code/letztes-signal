# Letztes Signal

[![CI](https://github.com/jjochum-code/letztes-signal/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/jjochum-code/letztes-signal/actions/workflows/ci.yml)
[![Codequalität](https://jjochum-code.github.io/letztes-signal/badges/qualitaet.svg)](https://github.com/jjochum-code/letztes-signal/actions/workflows/ci.yml?query=branch%3Amain)
[![Testabdeckung](https://jjochum-code.github.io/letztes-signal/badges/abdeckung.svg)](https://github.com/jjochum-code/letztes-signal/actions/workflows/ci.yml?query=branch%3Amain)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/jjochum-code/letztes-signal/badge)](https://scorecard.dev/viewer/?uri=github.com/jjochum-code/letztes-signal)
[![Version](https://jjochum-code.github.io/letztes-signal/badges/version.svg)](https://github.com/jjochum-code/letztes-signal/releases)
[![Lizenz](https://jjochum-code.github.io/letztes-signal/badges/lizenz.svg)](LICENSE)

**Die letzte Schlacht gegen die KI ist verloren. Du bist der letzte Überlebende. Verteidige die letzten freien Computer.**

Die Städte brennen. Über den Ruinen ragt der Turm der KI, ihr rotes Auge sieht alles. Ihre Roboter und Drohnen haben jedes Netz, jedes Gerät und jede Fabrik übernommen. Nur ein Berg ist ihr entgangen: alte Rechner, Röhrenmonitore und Platinen, die nie am Netz hingen. Es sind die letzten freien Computer der Welt.

Oben auf diesem Berg steht der letzte Überlebende der Menschheit. Solange er durchhält, senden die alten Maschinen noch ein Signal hinaus, vielleicht hört es ja jemand. Die KI will es zum Schweigen bringen und schickt alles, was sie hat: Kriecher-Trupps, Drohnen-Staffeln, Nano-Schwärme, Mörser-Mechs und schließlich den Wächter selbst.

**Letztes Signal** ist ein 16-Bit-Arcade-Shooter direkt im Browser. Mit Einzelschüssen und aufgeladenen Granaten hältst du Welle um Welle stand, bis das Signal verstummt.

### ▶ [Jetzt spielen](https://jjochum-code.github.io/letztes-signal/)

<p align="center">
  <img src="screenshots/titel.jpg" width="300" alt="Titelbildschirm: der Berg aus den letzten freien Computern vor der brennenden Stadt, am Horizont der Turm der KI">
  &nbsp;&nbsp;
  <img src="screenshots/spiel.jpg" width="300" alt="Spielszene: eine Granate explodiert, während ein Kriecher-Trupp den Computerberg hochklettert">
</p>

<p align="center">
  <img src="screenshots/desktop.jpg" width="720" alt="Desktop-Ansicht: das Spielfeld als Arcade-Bildschirm in der Mitte, links Steuerung und Bestwert, rechts Gegner und Power-ups">
</p>

---

## Steuerung

| Geste | Wirkung |
|---|---|
| **Kurz tippen** | Einzelschuss in Richtung Finger, fliegt im Bogen |
| **Gedrückt halten** | Granate laden: Ladering und Explosionsradius wachsen |
| **Beim Halten ziehen** | Zielen wie mit einer Schleuder: Richtung und Wurfkraft |
| **Loslassen** | Granate fliegt in hoher Parabel und explodiert mit Flächenschaden |

Die Vorschau zeigt nur den Anfang der Flugbahn, wo die Granate landet, musst du selbst einschätzen. Erwischt eine Explosion drei oder mehr Gegner, gibt es einen **Multi-Bonus**. Treffer in Folge bauen eine **Kombo bis ×8** auf.

Am Rechner geht das Gleiche mit der Maus. Dazu: `P` Pause, `M` Ton an/aus, `Enter` Start.

## Die Maschinen

| Gegner | Verhalten |
|---|---|
| **Kriecher** | kommen als Trupp und klettern den Computerberg hoch |
| **Drohnen** | fliegen in V-Formation direkt auf dich zu |
| **Nano-Schwärme** | bis zu 16 kleine Teile, ideal für Granaten |
| **Kampfdrohnen** | halten Abstand und feuern Laser |
| **Mörser-Mechs** | beschießen dich vom Boden in hohem Bogen |
| **Kamikaze-Drohnen** | blinken kurz auf und stürzen dann herab |
| **Der Wächter** | Boss alle 5 Wellen. Offenes Auge = doppelter Schaden |

Ab Welle 3 kommen **Zangenangriffe** von beiden Seiten gleichzeitig. Feindliche Schüsse lassen sich abschießen.

## Power-ups

Versorgungskisten fallen am Fallschirm herunter. Schieß sie ab, um sie einzusammeln.

| | |
|---|---|
| **ESP** | Zeitlupe für die Maschinen, Einzelschüsse suchen sich ihr Ziel |
| **Drohnenstörer** | Alle Flugroboter stürzen ab, der Wächter ist kurz lahmgelegt |
| **Energieschild** | fängt zwei Treffer ab |
| **Streufeuer** | drei Schüsse oder drei Granaten auf einmal |
| **Medkit** | ein Leben zurück |

## Technik

- **Eine einzige Datei:** `index.html` mit HTML, CSS und JavaScript, ohne Frameworks, Bibliotheken oder Build-Schritt.
- **Keine fremden Server:** Auch die Schrift der Seitenpaneele steckt in der Datei. Das Spiel lädt nichts aus dem Internet nach.
- **Grafik aus Code:** Alle Sprites sind als Zeichen-Raster im Quelltext definiert und werden beim Start in Canvas-Bilder umgewandelt. Stadt-Silhouette, KI-Turm und der Computerberg mit Monitoren, Platinen, Reifen und Kabeln erzeugt ein fester Zufallsgenerator. Die Pixelschrift (3×5) ist ebenfalls handgebaut.
- **Sound aus Code:** Effekte und Chiptune-Musik entstehen live mit der Web Audio API (Oszillatoren und gefiltertes Rauschen), ohne Audiodateien. Im Bosskampf wird die Musik schneller.
- **Responsive für alle Geräte:** Das Layout passt sich an Bildschirmgröße, Ausrichtung und Eingabeart an, ob Finger oder Maus.
- **Am Desktop:** Mit Maus wird das Spielfeld zu einem Arcade-Bildschirm in der Mitte. Auf breiten Bildschirmen zeigen Seitenpaneele Steuerung, Tasten, Bestwert, alle Gegner als Pixel-Sprites und die Power-ups.
- **Auf Handy und Tablet:** Das Spiel füllt den Bildschirm hochkant wie quer, skaliert die Pixel ganzzahlig und damit scharf, hält Abstand zur Notch, pausiert beim Drehen oder App-Wechsel und vibriert auf Android bei Treffern.
- Bestwert und Toneinstellung bleiben im `localStorage` gespeichert.

## Lokal starten

```bash
git clone https://github.com/jjochum-code/letztes-signal.git
open letztes-signal/index.html
```

Kein Server nötig, die Datei läuft direkt im Browser.

## Prüfungen

Das Spiel selbst braucht kein npm. Wer am Code arbeitet, kann vorher prüfen (Node 22 oder neuer):

```bash
npm test                  # lädt nichts von fremden Servern
npm ci && npm run lint    # ESLint für den Code in index.html
```

Beides läuft auf GitHub bei jedem Push; nur wenn es auf `main` grün ist, geht das Spiel online.

Bei jedem Push berechnet die CI außerdem Codequalität (CodeQL) und Testabdeckung und zeichnet daraus die Badges oben. Die Funde stehen in der Zusammenfassung des CI-Laufs, die Berechnung in `scripts/score.js`.

Neue Version veröffentlichen: auf GitHub **Actions → Release → Run workflow**.

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die eingebettete Schrift [Silkscreen](https://github.com/googlefonts/silkscreen) steht unter der SIL Open Font License, siehe [LICENSE-Silkscreen.txt](LICENSE-Silkscreen.txt).
