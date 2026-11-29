// Modul: Kocher beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'kocher',
  titel: 'Kocher beraten',
  kurz: 'Kochersysteme, Gas bei Kälte, Spiritus, Benzin und Sicherheit',
  symbol: '🔥',
  status: 'Entwurf',
  beschreibung:
    'Vom Wochenendtrip bis zur Expedition: So findest du den Kocher, der zu Tour, Klima und Reiseziel passt, und erklärst, wie man sicher damit kocht.',

  lektionen: [
    {
      id: 'ueberblick',
      titel: 'Bedarf und Kochersysteme im Überblick',
      minuten: 5,
      text: `
## Die wichtigsten Fragen

- **Was wird gekocht?** Nur Wasser für Trockennahrung und Kaffee, oder richtige Mahlzeiten?
- **Für wie viele Personen?**
- **Wo und wann?** Sommer im Mittelgebirge, Winter, große Höhe?
- **Wohin geht die Reise?** Ist der Brennstoff dort zu bekommen? Geht es mit dem Flugzeug?
- **Wie wichtig sind Gewicht und Packmaß?**

## Die drei Kochersysteme

::: vergleich
### Gaskocher
Brennt mit Gas aus einer Schraubkartusche.
+ leicht, sauber und einfach zu bedienen
+ Flamme gut regulierbar
- schwächelt bei Kälte
- Kartuschen nicht überall erhältlich, dürfen nicht ins Flugzeug
Typisch: Wochenend- und Sommertouren
### Spirituskocher
Brennt mit Brennspiritus, meist ohne bewegliche Teile.
+ sehr robust und einfach
+ Brennspiritus fast überall erhältlich
- langsamer, Flamme schwer zu regulieren
- Flamme bei Tageslicht kaum sichtbar
Typisch: Einsteiger, Kanutouren, Skandinavien
### Benzin- und Mehrstoffkocher
Brennt mit flüssigem Brennstoff aus einer Flasche mit Pumpe.
+ leistungsstark, auch bei Kälte und in der Höhe
+ Brennstoff weltweit erhältlich
- schwerer und teurer
- Vorheizen und regelmäßige Wartung nötig
Typisch: Expeditionen, Winter, Fernreisen
:::

> Merke: Erst klären, wohin die Reise geht und was gekocht wird. Dann ergibt sich das System fast von selbst.
`,
    },
    {
      id: 'gas',
      titel: 'Gaskocher und Kartuschen',
      minuten: 5,
      text: `
Gaskocher sind die beliebteste Wahl für Touren in Europa. Sie werden auf eine **Schraubkartusche mit Ventil** geschraubt, die sich nach dem Kochen wieder abschrauben lässt.

## Gas bei Kälte

In den Kartuschen steckt eine Mischung aus **Butan, Isobutan und Propan**. Damit der Kocher brennt, muss das flüssige Gas in der Kartusche verdampfen. Das klappt nur bis zu einer bestimmten Temperatur:

[bild: gas-kaelte]

Reines Butan liefert also schon um den Gefrierpunkt kaum noch Druck. **Wintergas** enthält deshalb mehr Propan oder Isobutan.

> Tipp: Bei Kälte die Kartusche nachts im Schlafsack oder tagsüber in der Jacke warm halten. So bringt der Kocher deutlich mehr Leistung. Nie mit einer Flamme anwärmen!

## Aufsatzkocher oder Kocher mit Schlauch?

::: vergleich
### Aufsatzkocher
Der Brenner sitzt direkt auf der Kartusche.
+ sehr leicht und klein
- hoher Schwerpunkt, große Töpfe kippeln
- Windschutz darf die Kartusche nicht einschließen
Typisch: Solotouren, kleine Töpfe
### Kocher mit Schlauch
Der Brenner steht flach am Boden, die Kartusche ist per Schlauch angeschlossen.
+ tiefer Schwerpunkt, stabil auch mit großen Töpfen
+ rundum Windschutz möglich
- etwas schwerer
Typisch: Gruppen, richtige Mahlzeiten
:::

> Achtung: Bei Aufsatzkochern nie einen Windschutz rund um Kocher und Kartusche stellen. Die Hitze staut sich an der Kartusche, das kann gefährlich werden.

## Was ist ein Piezozünder?

Viele Gaskocher haben einen **Piezozünder**: einen kleinen Knopf am Brenner. Drückt man ihn, wird ein Kristall zusammengepresst und erzeugt dabei einen **Funken**, der das ausströmende Gas entzündet. So braucht man kein Feuerzeug zum Anzünden.

- **Praktisch:** schnell und bequem, auch mit Handschuhen.
- **Schwachstelle:** Bei **Nässe**, in **großer Höhe** oder nach vielen Jahren kann er versagen.

> Merke: Trotz Piezozünder immer ein **Feuerzeug als Reserve** einpacken.

## Kochsysteme mit Wärmetauscher

Es gibt auch Systeme, bei denen Topf und Brenner fest zusammengehören. Ein Wärmetauscher am Topfboden nutzt die Hitze besonders gut. Sie bringen Wasser sehr schnell zum Kochen, sind aber eher zum Wasserkochen als für richtige Mahlzeiten gedacht.

## Fliegen mit Gaskocher

Gaskartuschen dürfen **weder ins Handgepäck noch ins Aufgabegepäck**. Am Reiseziel neue Kartuschen kaufen und vorher prüfen, ob es dort passende gibt.
`,
    },
    {
      id: 'spiritus-benzin',
      titel: 'Spiritus- und Benzinkocher',
      minuten: 5,
      text: `
## Spirituskocher

Spirituskocher sind einfach und robust: Brennspiritus in den Brenner füllen, anzünden, fertig. Brennspiritus gibt es in Drogerien und Baumärkten, auch im Ausland fast überall.

- Langsamer als Gas, die Flamme lässt sich kaum regulieren.
- Gut geeignet für Einsteiger, Kanutouren und Skandinavien.

> Achtung: Die Spiritusflamme ist bei Tageslicht **kaum zu sehen**. Nie Spiritus nachfüllen, solange der Brenner noch brennt oder heiß ist. Verbrennungsgefahr!

## Benzin- und Mehrstoffkocher

Bei diesen Kochern steckt der Brennstoff in einer **Flasche mit Pumpe**. Durch Pumpen entsteht Druck, der Brennstoff wird zum Brenner geleitet und dort verdampft. Vor dem eigentlichen Kochen wird der Brenner **vorgeheizt**.

- **Reinbenzin** (Waschbenzin) brennt am saubersten.
- Viele Mehrstoffkocher vertragen auch Autobenzin, Petroleum oder Diesel. Das rußt mehr und braucht mehr Wartung.
- Brennstoff ist weltweit erhältlich, die Kocher funktionieren auch bei großer Kälte und in der Höhe.

> Praxis: Wer einen Benzinkocher kauft, sollte ihn zu Hause einmal ausprobieren und die Wartung kennen. Düse und Dichtungen regelmäßig prüfen und reinigen.
`,
    },
    {
      id: 'praxis',
      titel: 'Sicher und sparsam kochen',
      minuten: 4,
      text: `
## Sicherheit

- **Nie im Zelt kochen.** Es droht eine Kohlenmonoxidvergiftung und das Zelt kann in Sekunden brennen.
- Kocher auf einen **stabilen, ebenen Untergrund** stellen, weg von trockenem Gras und Zeltstoff.
- Brennstoff und Kartuschen vom Feuer fernhalten.

## Brennstoff sparen

- **Deckel auf den Topf.**
- **Windschutz** verwenden (bei Aufsatzkochern nicht rund um die Kartusche).
- Die Flamme nicht größer als den Topfboden einstellen.

## Wasser abkochen

Wasser aus unsicheren Quellen **sprudelnd kochen lassen**: etwa **1 Minute**, oberhalb von etwa 2000 Metern **3 Minuten**, weil Wasser in der Höhe schon bei niedrigerer Temperatur kocht.

## Immer dabei

- **Feuerzeug als Reserve:** Piezo-Zünder können bei Nässe oder in der Höhe versagen.
- Topfset passend zur Personenzahl, Topfgreifer, eventuell ein kleines Reinigungsset.

> Merke: Sicherheit geht vor. Wer im Zelt kochen will, um sich zu wärmen, setzt sein Leben aufs Spiel.
`,
    },
  ],

  quiz: [
    {
      lektion: 'ueberblick',
      situation: 'Eine Kundin macht im Sommer Wochenendtouren und will nur Wasser für Trockennahrung und Kaffee kochen. Es soll leicht und einfach sein.',
      frage: 'Welches System empfiehlst du?',
      antworten: ['Gaskocher', 'Benzinkocher für Expeditionen', 'Großer Zweiflammen-Campingkocher', 'Gar keinen Kocher'],
      richtig: 0,
      erklaerung: 'Gaskocher sind leicht, sauber und einfach. Für Sommer-Wochenendtouren sind sie die typische Wahl.',
    },
    {
      lektion: 'ueberblick',
      situation: 'Ein Kunde plant eine Expedition in große Höhe mit viel Kälte. Ob es vor Ort Gaskartuschen gibt, ist unklar.',
      frage: 'Welcher Kocher passt am besten?',
      antworten: ['Benzin- oder Mehrstoffkocher', 'Aufsatz-Gaskocher mit Butankartusche', 'Spirituskocher', 'Teelicht-Kocher'],
      richtig: 0,
      erklaerung: 'Benzin- und Mehrstoffkocher sind leistungsstark bei Kälte und in der Höhe, und flüssiger Brennstoff ist weltweit erhältlich.',
    },
    {
      lektion: 'ueberblick',
      situation: 'Ein Paar plant eine Kanutour in Skandinavien. Der Kocher soll robust und einfach sein, der Brennstoff leicht zu bekommen.',
      frage: 'Was bietet sich an?',
      antworten: ['Spirituskocher', 'Benzinkocher mit Diesel', 'Kochsystem mit Wärmetauscher und Spezialkartusche', 'Gar kein Kocher'],
      richtig: 0,
      erklaerung: 'Spirituskocher sind sehr robust, haben kaum Technik, und Brennspiritus ist fast überall erhältlich.',
    },
    {
      lektion: 'gas',
      frage: 'Warum lässt die Leistung eines Gaskochers bei Kälte nach?',
      antworten: [
        'Das Gas in der Kartusche verdampft bei Kälte schlecht, vor allem Butan',
        'Weil die Flamme bei Kälte erfriert',
        'Weil der Topf bei Kälte schwerer wird',
        'Gaskocher funktionieren bei Kälte genauso gut',
      ],
      richtig: 0,
      erklaerung: 'Butan verdampft nur bis etwa −0,5 °C. Darunter baut die Kartusche kaum noch Druck auf.',
    },
    {
      lektion: 'gas',
      frage: 'Welches Gas verdampft auch bei großer Kälte noch am besten?',
      antworten: ['Propan', 'Butan', 'Alle gleich gut', 'Keines unter 10 °C'],
      richtig: 0,
      erklaerung: 'Propan verdampft bis etwa −42 °C. Wintergas enthält deshalb mehr Propan oder Isobutan.',
    },
    {
      lektion: 'gas',
      situation: 'Ein Kunde ist im Spätherbst unterwegs. Morgens bei Frost bringt sein Gaskocher kaum Leistung.',
      frage: 'Was rätst du ihm?',
      antworten: [
        'Die Kartusche nachts im Schlafsack warm halten und Wintergas verwenden',
        'Die Kartusche über der Flamme anwärmen',
        'Den Kocher im Zelt laufen lassen, da ist es wärmer',
        'Die Kartusche schütteln, bis sie warm wird',
      ],
      richtig: 0,
      erklaerung: 'Eine warme Kartusche liefert mehr Druck. Wintergas mit mehr Propan oder Isobutan hilft zusätzlich. Kartuschen nie mit Flamme erwärmen.',
    },
    {
      lektion: 'gas',
      situation: 'Eine Kundin fliegt nach Norwegen und will ihre Gaskartusche im Koffer mitnehmen.',
      frage: 'Was sagst du ihr?',
      antworten: [
        'Gaskartuschen dürfen weder ins Handgepäck noch in den Koffer, vor Ort neue kaufen',
        'Im Koffer ist das kein Problem',
        'Im Handgepäck ist es erlaubt',
        'Nur volle Kartuschen sind verboten, halb leere gehen',
      ],
      richtig: 0,
      erklaerung: 'Gaskartuschen sind im Flugzeug verboten. Am Ziel kaufen und vorher prüfen, ob es dort passende gibt.',
    },
    {
      lektion: 'gas',
      frage: 'Welchen Vorteil hat ein Gaskocher mit Schlauch gegenüber einem Aufsatzkocher?',
      antworten: [
        'Tiefer Schwerpunkt, stabil auch mit großen Töpfen, und rundum Windschutz ist möglich',
        'Er ist leichter',
        'Er braucht keine Kartusche',
        'Er funktioniert ohne Sauerstoff',
      ],
      richtig: 0,
      erklaerung: 'Weil der Brenner flach am Boden steht, kippelt nichts, und die Kartusche steht außerhalb des Windschutzes.',
    },
    {
      lektion: 'gas',
      frage: 'Warum darf man bei einem Aufsatzkocher keinen Windschutz rund um Kocher und Kartusche stellen?',
      antworten: [
        'Die Hitze staut sich an der Kartusche, das kann gefährlich werden',
        'Weil der Kocher dann zu langsam wird',
        'Weil der Windschutz schmelzen würde',
        'Das ist kein Problem, man darf es',
      ],
      richtig: 0,
      erklaerung: 'Eine eingeschlossene Kartusche wird heiß. Bei Aufsatzkochern Windschutz nur so stellen, dass die Kartusche frei bleibt.',
    },
    {
      lektion: 'gas',
      frage: 'Wie funktioniert ein Piezozünder an einem Gaskocher?',
      antworten: [
        'Auf Knopfdruck wird ein Kristall zusammengepresst und erzeugt einen Funken, der das Gas entzündet',
        'Er enthält eine kleine Batterie, die eine Glühspirale heizt',
        'Er ist eine eingebaute Streichholzschachtel',
        'Er zündet das Gas durch Sonnenlicht',
      ],
      richtig: 0,
      erklaerung: 'Der Druck auf den Kristall erzeugt einen Funken. Bei Nässe oder in großer Höhe kann das versagen, deshalb gehört ein Feuerzeug als Reserve dazu.',
    },
    {
      lektion: 'spiritus-benzin',
      frage: 'Was ist bei Spirituskochern die wichtigste Sicherheitsregel?',
      antworten: [
        'Nie nachfüllen, solange der Brenner brennt oder heiß ist, die Flamme ist bei Tageslicht kaum sichtbar',
        'Immer bei geschlossenem Zelt kochen',
        'Spiritus immer mit Wasser verdünnen',
        'Den Brenner nach dem Kochen sofort in den Rucksack packen',
      ],
      richtig: 0,
      erklaerung: 'Weil man die Flamme oft nicht sieht, passieren beim Nachfüllen schwere Verbrennungen.',
    },
    {
      lektion: 'spiritus-benzin',
      frage: 'Welcher Brennstoff brennt in einem Benzinkocher am saubersten?',
      antworten: ['Reinbenzin (Waschbenzin)', 'Diesel', 'Autobenzin', 'Speiseöl'],
      richtig: 0,
      erklaerung: 'Reinbenzin verbrennt sauber. Autobenzin, Petroleum oder Diesel gehen bei vielen Mehrstoffkochern auch, rußen aber mehr.',
    },
    {
      lektion: 'spiritus-benzin',
      frage: 'Was gehört zu den Nachteilen eines Benzinkochers?',
      antworten: [
        'Er ist schwerer, muss vorgeheizt und regelmäßig gewartet werden',
        'Er funktioniert nicht bei Kälte',
        'Der Brennstoff ist nirgends erhältlich',
        'Er ist leistungsschwach',
      ],
      richtig: 0,
      erklaerung: 'Benzinkocher sind leistungsstark und weltweit nutzbar, brauchen aber Übung, Vorheizen und Wartung.',
    },
    {
      lektion: 'praxis',
      situation: 'Ein Kunde fragt, ob er bei Regen nicht einfach im Zelt kochen kann.',
      frage: 'Was antwortest du?',
      antworten: [
        'Nein, es drohen Kohlenmonoxidvergiftung und Feuer',
        'Ja, wenn das Zelt geschlossen ist, bleibt es wärmer',
        'Ja, aber nur mit Gaskochern',
        'Ja, wenn er sich beeilt',
      ],
      richtig: 0,
      erklaerung: 'Im Zelt kochen ist lebensgefährlich: Kohlenmonoxid ist unsichtbar und geruchlos, und Zeltstoff brennt in Sekunden.',
    },
    {
      lektion: 'praxis',
      frage: 'Wie spart man beim Kochen am meisten Brennstoff?',
      antworten: [
        'Deckel auf den Topf, Windschutz nutzen und die Flamme nicht größer als den Topfboden stellen',
        'Immer auf voller Flamme kochen',
        'Ohne Deckel, damit man sieht, wann es kocht',
        'Den Topf nur halb auf den Brenner stellen',
      ],
      richtig: 0,
      erklaerung: 'Ein Deckel hält die Wärme im Topf, Windschutz verhindert Verluste, und eine zu große Flamme heizt nur die Luft.',
    },
    {
      lektion: 'praxis',
      frage: 'Wie lange sollte man Wasser aus einer unsicheren Quelle abkochen?',
      antworten: [
        'Etwa 1 Minute sprudelnd, oberhalb von etwa 2000 Metern 3 Minuten',
        'Kurz bis es dampft',
        'Mindestens eine halbe Stunde',
        'Abkochen bringt nichts',
      ],
      richtig: 0,
      erklaerung: 'Sprudelndes Kochen tötet Krankheitserreger ab. In der Höhe kocht Wasser schon bei niedrigerer Temperatur, deshalb länger.',
    },
    {
      lektion: 'praxis',
      frage: 'Warum sollte man trotz Piezo-Zündung ein Feuerzeug dabeihaben?',
      antworten: [
        'Piezo-Zünder können bei Nässe oder in der Höhe versagen',
        'Weil Piezo-Zünder nur einmal funktionieren',
        'Weil man sonst keinen Brennstoff nachfüllen kann',
        'Braucht man nicht, Piezo-Zünder funktionieren immer',
      ],
      richtig: 0,
      erklaerung: 'Fällt die Zündung aus, bleibt ohne Reserve-Feuerzeug das Essen kalt.',
    },
  ],
};
