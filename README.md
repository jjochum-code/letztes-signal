# Letztes Signal

**Die KI hat die Macht übernommen. Du bist der letzte Mensch. Halte den Schrottberg.**

Ein 16-Bit-Arcade-Shooter für Handy, Tablet und Desktop, direkt im Browser: Du stehst auf einem Berg aus Elektroschrott, und die Maschinen kommen in Wellen. Mit Schüssen und aufgeladenen Granaten wehrst du Kriecher, Drohnen, Nano-Schwärme und Mörser-Mechs ab, bis der Wächter selbst erscheint.

### ▶ [Jetzt spielen](https://jjochum-code.github.io/letztes-signal/)

<p align="center">
  <img src="screenshots/titel.jpg" width="300" alt="Titelbildschirm: der Schrottberg vor der brennenden Stadt, am Horizont der Turm der KI">
  &nbsp;&nbsp;
  <img src="screenshots/spiel.jpg" width="300" alt="Spielszene: eine Granate explodiert, während ein Kriecher-Trupp den Schrottberg hochklettert">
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
| **Kriecher** | kommen als Trupp und klettern den Schrottberg hoch |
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
- **Grafik aus Code:** Alle Sprites sind als Zeichen-Raster im Quelltext definiert und werden beim Start in Canvas-Bilder umgewandelt. Stadt-Silhouette, KI-Turm und Schrottberg mit Monitoren, Platinen, Reifen und Kabeln erzeugt ein fester Zufallsgenerator. Die Pixelschrift (3×5) ist ebenfalls handgebaut.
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
