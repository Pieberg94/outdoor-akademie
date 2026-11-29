# Outdoor-Akademie

Schulungs-App für die Fachberatung im Outdoor-Handel. Läuft im Browser auf PC und Smartphone, lässt sich wie eine App installieren und funktioniert offline.

Stand: 2026-11-28 – elf Module. Bekleidung: Wanderschuhe, Regenjacken, Regenhosen, Winterjacken, Base Layer und Merino, Insektenschutz (Craghoppers). Ausrüstung: Rucksäcke, Schlafsäcke, Schlafmatten, Kocher, Fahrrad- und Bikepackingtaschen (Inhalte sind ein **Entwurf** und noch nicht vollständig fachlich geprüft). Jedes Modul hat einen Fragenpool mit mehr als 10 Fragen.

**Online:** <https://pieberg94.github.io/outdoor-akademie/> (öffentlich)
**Code:** <https://github.com/Pieberg94/outdoor-akademie>

## Auf dem Handy installieren

1. Die Online-Adresse in Chrome auf dem Handy öffnen.
2. Menü (⋮) → **App installieren** oder **Zum Startbildschirm hinzufügen**.
3. Einmal alle Module öffnen, dann funktionieren sie auch offline.

## Änderungen veröffentlichen

Nach dem Bearbeiten in PowerShell in diesem Ordner:

```powershell
git add -A
git commit -m "Kurze Beschreibung der Änderung"
git push
```

Nach ein bis zwei Minuten ist die neue Version online. Oder einfach Claude bitten: „Veröffentliche die Änderungen.“

## Lokal starten

1. PowerShell in diesem Ordner öffnen.
2. Server starten:
   ```powershell
   powershell -ExecutionPolicy Bypass -File server.ps1
   ```
3. Im Browser öffnen: <http://localhost:8080/>
4. Beenden mit `Strg+C`.

Es muss nichts installiert werden: kein Node.js, kein Python. Der Server ist ein kleines PowerShell-Skript.

## Was wo liegt

| Datei / Ordner | Inhalt |
|---|---|
| `inhalte/` | **Die Lerninhalte.** Hier arbeitest du am meisten. |
| `inhalte/index.js` | Gruppen (Bekleidung, Ausrüstung), Module und ihre Reihenfolge |
| `inhalte/wanderschuhe.js` | Modul „Wanderschuhe beraten“ |
| `inhalte/regenjacken.js` | Modul „Regenjacken und Schichtenprinzip“ |
| `inhalte/rucksaecke.js` | Modul „Rucksäcke beraten“ |
| `inhalte/schlafsaecke.js` | Modul „Schlafsäcke beraten“ |
| `inhalte/schlafmatten.js` | Modul „Schlafmatten beraten“ |
| `inhalte/kocher.js` | Modul „Kocher beraten“ |
| `inhalte/baselayer.js` | Modul „Base Layer und Merino“ |
| `inhalte/insektenschutz.js` | Modul „Insektenschutz mit Craghoppers“ |
| `inhalte/winterjacken.js` | Modul „Winterjacken beraten“ |
| `inhalte/regenhosen.js` | Modul „Regenhosen beraten“ |
| `inhalte/radtaschen.js` | Modul „Fahrrad- und Bikepackingtaschen“ |
| `inhalte/gespraeche.js` | Gesprächstraining: Kundengespräche mit Verzweigungen |
| `inhalte/glossar.js` | Glossar: Fachbegriffe mit kurzer Erklärung |
| `js/app.js` | Seiten, Navigation, Quiz |
| `js/text.js` | Wandelt den Lektionstext in HTML um |
| `js/bilder.js` | Grafiken für die Lektionen |
| `js/fortschritt.js` | Speichert den Lernfortschritt und den Namen im Browser |
| `js/nachweis.js` | Berechnet den Prüfcode für Schulungsnachweise |
| `js/gipfelbuch.js` | Gipfelbuch: Gipfelnamen und Höhen je Modul, zeichnet die Wanderkarte |
| `js/topo.js` | Berechnet die Höhenlinien (wie auf einer Topo-Karte) für Hintergrund und Kopfbereich. Eine andere Zahl bei `seed` ergibt eine andere Landschaft. |
| `css/style.css` | Aussehen (Farben, Abstände, heller und dunkler Modus) |
| `sw.js` | Offline-Modus (Service Worker) |
| `manifest.webmanifest`, `icons/` | Installierbarkeit als App und Logo. `icons/icon.svg` ist das Logo (Buch und Berge), `icons/icon-vollflaeche.svg` die Vorlage für Android-Masken und iPhone. Die PNG-Dateien werden daraus erzeugt. Bei einem neuen Logo die Versionsnummer `?v=2` in `index.html`, `manifest.webmanifest`, `sw.js` und `js/app.js` erhöhen. |
| `server.ps1` | Lokaler Webserver zum Testen |

## Inhalte bearbeiten

Öffne eine Moduldatei in `inhalte/`. Jede Lektion hat einen `text` zwischen zwei Backticks (`` ` ``). Darin gilt, immer mit **einer Leerzeile zwischen den Blöcken**:

```
## Zwischenüberschrift

Normaler Absatz mit **fettem Wort**.

- Aufzählung
- noch ein Punkt

1. Schritt eins
2. Schritt zwei

| Spalte 1 | Spalte 2 |
|---|---|
| Wert | Wert |

> Tipp: grüner Hinweiskasten
> Merke: grüner Hinweiskasten
> Achtung: gelber Warnkasten
> Praxis: Kasten für Tipps aus dem Verkaufsalltag

[bild: rucksack-teile]

::: vergleich
### Netzrücken
Kurze Beschreibung
+ Vorteil (grüner Haken)
- Nachteil (rotes Kreuz)
Typisch: Zeile unten in der Karte
### Kontaktrücken
...
:::
```

- `[bild: name]` fügt eine Grafik aus `js/bilder.js` ein. Vorhanden: `rucksack-teile`, `beckenkamm`, `lastkontrollriemen`. Neue Grafiken zeichnet Claude.
- `::: vergleich` zeigt Karten nebeneinander (auf dem Handy untereinander). Innerhalb des Blocks dürfen keine Leerzeilen stehen. Ein `*` am Ende des Titels (`### Beckenkamm *`) hebt die Karte grün hervor.
- `::: marken` zeigt Marken als Etiketten. Jede Gruppe beginnt mit `### Titel`, jede Marke steht in einer Zeile mit `- `. Ein `*` am Ende (`- Marke *`) hebt eine Marke mit ★ hervor.

Ein Modul darf beliebig viele Lektionen haben.

Quizfragen sehen so aus. `richtig` ist die Nummer der richtigen Antwort, **gezählt ab 0**. Die Antworten werden im Quiz automatisch gemischt. `lektion` ist die `id` der Lektion, in der die Antwort steht. Sie wird nach der Antwort angezeigt und in der Auswertung verlinkt. Wichtig: Jede Quizfrage sollte sich mit der Lektion beantworten lassen.

```js
{
  lektion: 'packen',
  situation: 'Optional: eine Kundensituation',
  frage: 'Die Frage?',
  antworten: ['richtige Antwort', 'falsch', 'falsch', 'falsch'],
  richtig: 0,
  erklaerung: 'Warum das richtig ist.',
},
```

Nach dem Speichern die Seite im Browser neu laden.

## Neues Modul anlegen

1. `inhalte/wanderschuhe.js` kopieren und umbenennen, z. B. `inhalte/rucksaecke.js`.
2. `id`, `titel`, Lektionen und Quiz anpassen. Die `id` muss eindeutig sein und darf keine Leerzeichen enthalten.
3. In `inhalte/index.js` importieren und in die passende Gruppe eintragen.
4. Den Dateinamen in `sw.js` bei `DATEIEN` ergänzen (für den Offline-Modus).

Oder einfach Claude fragen: „Leg ein Modul zu Rucksäcken an.“

## Bestehen

Pro Durchgang werden 10 zufällige Fragen aus allen Fragen des Moduls gezogen. So lohnt es sich, das Quiz mehrmals zu machen. Für ein einzelnes Modul lässt sich die Zahl mit `quizAnzahl: 12,` (neben `titel`) ändern.

Ein Quiz wird erst freigeschaltet, wenn mindestens 75 % der Lektionen eines Moduls gelesen sind (aufgerundet, z. B. 3 von 4 oder 5 von 6). Es gilt ab 80 % richtigen Antworten als bestanden. Beide Werte stehen in `js/fortschritt.js` (`FREISCHALTEN_AB`, `BESTEHEN_AB`).

## Wo der Fortschritt gespeichert wird

Der Fortschritt liegt im Speicher des Browsers, auf dem jeweiligen Gerät, nicht in einem Konto. Er fehlt auf anderen Geräten und in anderen Browsern und geht verloren bei privatem Modus, beim Löschen der Browserdaten und unter Umständen auf dem iPhone, wenn die Seite in Safari 7 Tage nicht benutzt wurde.

- Die App bittet den Browser nach dem ersten Lesen einer Lektion, die Daten dauerhaft zu behalten (`navigator.storage.persist()`). Bei installierten Apps klappt das meist, sonst entscheidet der Browser selbst.
- Auf der Startseite erklärt ein Hinweis das kurz. Er verschwindet nach „Verstanden“.
- Tipp: App installieren und Nachweise als PDF sichern.

## Gesprächstraining

In `inhalte/gespraeche.js` stehen Kundengespräche mit Verzweigungen. Der Kunde sagt etwas, man wählt eine von mehreren Antworten und bekommt sofort eine Rückmeldung („Gut gemacht“, „Geht besser“, „Lieber nicht“). Am Ende gibt es eine Auswertung in Prozent, das beste Ergebnis wird gespeichert. Die Gespräche erscheinen auf der Startseite unter „Gesprächstraining“ und auf der Seite des passenden Moduls.

Aufbau eines Gesprächs:

```js
{
  id: 'eindeutige-id',
  titel: 'Titel des Gesprächs',
  modul: 'wanderschuhe',            // passendes Modul
  kunde: { name: 'Sabine', symbol: '👩', info: 'Kurze Beschreibung' },
  start: 'start',
  schritte: {
    start: {
      kunde: 'Was der Kunde sagt',
      optionen: [
        { text: 'Antwort', bewertung: 'gut', feedback: 'Warum', weiter: 'naechster' },
        // bewertung: 'gut' (2 Punkte), 'ok' (1), 'schlecht' (0)
      ],
    },
    naechster: { kunde: 'Danke!', ende: true },
  },
}
```

## Gipfelbuch

Jedes Modul ist ein Gipfel auf einer Wanderkarte mit Höhenlinien. Ein bestandenes Quiz heißt „Gipfel erreicht“: Der Gipfel bekommt eine Fahne, der Weg dorthin wird orange und es gibt einen Eintrag mit Datum im Gipfelbuch. Oben stehen erreichte Gipfel, gesammelte Höhenmeter und der höchste Gipfel. Die Seite öffnet sich über den Link „Gipfelbuch“ im Kopfbereich der Startseite und nach einem bestandenen Quiz.

Die Gipfelnamen und Höhen sind erfunden und stehen oben in `js/gipfelbuch.js`.

## Frage des Tages

Auf der Startseite steht jeden Tag eine andere Frage aus allen Fragenpools. Alle sehen am selben Tag dieselbe Frage. Nach dem Antworten gibt es die Erklärung und einen Link zur passenden Lektion. Neue Quizfragen kommen automatisch mit in die Auswahl, es muss nichts eingetragen werden.

## Glossar

In `inhalte/glossar.js` stehen Fachbegriffe mit einer kurzen Erklärung. Die Glossar-Seite öffnet sich über „Glossar“ im Kopfbereich der Startseite und hat eine Suche. In den Lektionen sind die Begriffe gepunktet unterstrichen: Antippen zeigt die Erklärung. Jeder Begriff wird pro Lektion nur beim ersten Vorkommen markiert, und nicht in der Lektion, die ihn selbst erklärt.

Aufbau eines Eintrags:

```js
{
  begriff: 'Wassersäule',                 // Name im Glossar
  formen: ['Wassersäule'],                // optional: Schreibweisen in den Lektionen
  modul: 'regenjacken',                   // Modul, das den Begriff erklärt
  lektion: 'wassersaeule',                // optional: feste Lektion
  text: 'Kurze Erklärung in ein bis drei Sätzen.',
}
```

Groß- und Kleinschreibung zählt bei `formen`, Endungen wie -n, -en und -s werden mit erkannt. Ohne `lektion` sucht die App die erste Lektion des Moduls, in der der Begriff vorkommt. **Bei einem neuen Modul dort einen Eintrag ergänzen**, z. B. `zelte: ['Zeltspitze', 2240],`. Ohne Eintrag heißt der Gipfel wie das Modul und ist 2.000 m hoch.

## Schulungsnachweis

Nach einem bestandenen Quiz gibt es einen **Nachweis** mit Name, Modul, Datum, Ergebnis und Prüfcode. Der Name wird beim ersten Mal abgefragt und nur auf dem Gerät gespeichert. Der Nachweis lässt sich drucken oder als PDF speichern. Alle Nachweise stehen auf der Startseite unter „Meine Nachweise“.

Die Filialleitung kann auf der Startseite unter **„Nachweis prüfen“** Name, Modul, Datum, Ergebnis und Prüfcode eingeben. Passt der Code, wurden die Angaben nicht verändert.

Wichtig: Der Prüfcode ist ein einfacher Schutz gegen nachträglich veränderte Nachweise, aber keine fälschungssichere Prüfung, weil die App ohne Server läuft. Die Berechnung steht in `js/nachweis.js`.

## Farbschema

Oben rechts wechselt der Knopf zwischen automatisch (◐, wie das Gerät), hell (☀) und dunkel (☾). Die Wahl wird auf dem Gerät gespeichert.

## Wichtig für den Einsatz bei der Arbeit

- Der Lernfortschritt liegt nur im Browser des jeweiligen Geräts. Es gibt keine Konten und keinen Server, der Daten sammelt.
- Aufs Handy kommt die App erst, wenn sie im Internet liegt (z. B. GitHub Pages oder Netlify). Vorher klären: Darf der Inhalt öffentlich sein? Interne Infos wie Preise, Lieferanten oder Herstellerunterlagen nicht ohne Erlaubnis einbauen.
- Vor dem Einsatz mit Kollegen: Inhalte fachlich prüfen lassen und mit der Chefin oder dem Chef absprechen.
