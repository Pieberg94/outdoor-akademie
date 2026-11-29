// Modul: Fahrrad- und Bikepackingtaschen beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'radtaschen',
  titel: 'Fahrrad- und Bikepackingtaschen',
  kurz: 'Packtaschen oder Bikepacking, Taschenarten, Packen und Montage',
  symbol: '🚲',
  status: 'Entwurf',
  beschreibung:
    'Vom Pendeln bis zur mehrtägigen Gravel-Tour: So findest du mit dem Kunden das passende Taschensystem und erklärst, wie man es richtig packt und montiert.',

  lektionen: [
    {
      id: 'systeme',
      titel: 'Packtaschen oder Bikepacking?',
      minuten: 4,
      text: `
## Die wichtigsten Fragen

- **Welches Rad?** Trekkingrad, Gravelbike, Mountainbike, Rennrad? Gibt es einen Gepäckträger oder Befestigungsösen?
- **Welche Tour?** Pendeln, Tagestour, Radreise mit Übernachtung, Gelände?
- **Wie viel Gepäck?** Mit Zelt und Kocher oder nur Wechselkleidung?
- **Wie wichtig sind Gewicht und Fahrgefühl?**

## Die zwei Systeme

::: vergleich
### Packtaschen am Gepäckträger
Taschen, die seitlich am Gepäckträger hängen, hinten und auf Wunsch vorn am Lowrider.
+ viel Platz, leicht zu packen
+ schnell abgenommen, gut für Alltag und Reise
- braucht Gepäckträger, mehr Gewicht
- breiter und mehr Luftwiderstand
Typisch: Trekkingrad, Radreise, Pendeln
### Bikepacking-Taschen
Taschen, die direkt an Lenker, Rahmen und Sattelstütze befestigt werden.
+ leicht und schmal, gut im Gelände
+ passt auch an Räder ohne Gepäckträger
- weniger Platz, Packen braucht Übung
Typisch: Gravelbike, Mountainbike, leichte Touren
:::

> Merke: Wer viel Gepäck hat und auf Asphalt reist, ist mit Packtaschen oft besser bedient. Wer leicht und sportlich unterwegs ist oder ins Gelände will, greift zu Bikepacking-Taschen.
`,
    },
    {
      id: 'taschen',
      titel: 'Die Bikepacking-Taschen im Detail',
      minuten: 6,
      text: `
[bild: bikepacking]

## 1. Lenkerrolle

Eine Rolle quer vor dem Lenker. Ideal für **leichtes, sperriges Gepäck** wie Schlafsack, Isomatte oder Zelt.

- Genug **Abstand zum Vorderrad** lassen, bei Federgabeln auch beim Einfedern.
- **Brems- und Schaltzüge** dürfen nicht abgeknickt werden.
- Bei **Rennlenkern** begrenzt der Abstand zwischen den Griffen die Breite der Rolle.

## 2. Oberrohrtasche

Eine kleine Tasche auf dem Oberrohr direkt hinter dem Vorbau. Für **Snacks, Handy und Powerbank**, an die man während der Fahrt kommt. Die Knie dürfen beim Treten nicht anstoßen.

## 3. Rahmentasche

Sitzt im Rahmendreieck, also **tief und mittig** am Rad. Der beste Platz für **schwere Sachen**.

- Es gibt **volle Rahmentaschen** und **halbe Rahmentaschen**. Halbe lassen Platz für Trinkflaschen.
- Die Tasche muss zur **Rahmengröße und Form** passen.

## 4. Satteltasche

Eine große Tasche hinter dem Sattel, befestigt an Sattelstütze und Sattelgestell. Für **Kleidung und leichtere Sachen**.

- Zwischen Sattel und Hinterrad braucht es genug Platz, besonders bei kleinen Rahmen und vollgefederten Rädern.
- Bei **absenkbaren Sattelstützen (Variostützen)** passen viele Satteltaschen nicht oder nur eingeschränkt. Vorher prüfen.

## 5. Gabeltaschen

Kleine Taschen seitlich an der Gabel. Dafür braucht die Gabel **Gewindeösen** oder passende Halterungen.

> Tipp: Nicht jedes Rad braucht alle Taschen. Für eine Übernachtung im Sommer reichen oft Satteltasche, Rahmentasche und Lenkerrolle.
`,
    },
    {
      id: 'packen',
      titel: 'Richtig packen und montieren',
      minuten: 5,
      text: `
## Bikepacking-Taschen packen

| Tasche | Was hinein gehört |
|---|---|
| Lenkerrolle | Schlafsack, Isomatte, Zelt: leicht und sperrig |
| Rahmentasche | Schweres: Werkzeug, Essen, Wasser, Kocher |
| Satteltasche | Kleidung und leichtere Sachen |
| Oberrohrtasche | Snacks, Handy, Powerbank |

- **Schweres tief und mittig**, also in die Rahmentasche. Das Rad bleibt so stabil und lenkt sich gut.
- In der **Satteltasche** schwerere Sachen nach vorn, nah an die Sattelstütze. Eine zu voll gestopfte Satteltasche schaukelt hin und her.

## Packtaschen packen

- **Links und rechts gleich schwer** beladen.
- **Schweres nach unten** und nah an den Gepäckträger.
- Mit **Lowrider-Taschen vorn** verteilt sich das Gewicht besser, das Hinterrad wird entlastet.
- Die **maximale Zuladung** des Gepäckträgers beachten. Sie steht auf dem Träger oder in der Anleitung.

## Montage

- Alle Riemen **fest anziehen** und nach den ersten Kilometern nachziehen.
- An Stellen, wo Taschen und Riemen den Rahmen berühren, **Schutzfolie** aufkleben. So scheuert der Lack nicht durch.
- Prüfen, dass nichts an **Reifen, Zügen oder Knien** schleift.

> Praxis: Am besten die Taschen gemeinsam mit dem Kunden an sein eigenes Rad halten oder montieren. So sieht man sofort, ob Rahmentasche, Lenkerrolle und Satteltasche passen.
`,
    },
    {
      id: 'wasserdicht',
      titel: 'Wasserdicht, Pflege und Beratung',
      minuten: 4,
      text: `
## Wasserdicht oder wasserabweisend?

::: vergleich
### Wasserdicht
Verschweißte Nähte und ein Rollverschluss.
+ der Inhalt bleibt auch bei Dauerregen trocken
- Zugriff etwas umständlicher
Typisch: Radreisen, Bikepacking bei jedem Wetter
### Wasserabweisend
Genähte Taschen, oft mit Reißverschluss.
+ schneller Zugriff
- bei Dauerregen kann Wasser durch Nähte und Reißverschluss
Typisch: Pendeln, kurze Touren, Oberrohrtaschen
:::

> Tipp: Wichtige Sachen wie Schlafsack und Elektronik zusätzlich in Packsäcke stecken, auch in wasserdichten Taschen.

## Pflege

- Schmutz mit Wasser und einem weichen Tuch abwischen.
- Reißverschlüsse und Rollverschlüsse sauber halten.
- Befestigungen, Riemen und Haken regelmäßig auf Verschleiß prüfen.

## Checkliste für die Beratung

- **Rad:** Rahmengröße und Form, Gepäckträger, Gewindeösen an Gabel und Rahmen, Federgabel, Variostütze, Lenkerform
- **Tour:** Gelände oder Asphalt, mit oder ohne Übernachtung, wie viele Tage
- **Gepäck:** Zelt, Schlafsack, Kocher oder nur Wechselkleidung

> Merke: Bei Bikepacking-Taschen entscheidet das Rad mit. Lass dir Fotos vom Rad zeigen oder bitte den Kunden, das Rad zur Anprobe mitzubringen.
`,
    },
    {
      id: 'marken',
      titel: 'Ortlieb und Cyclite im Vergleich',
      minuten: 4,
      text: `
Zwei Marken für Radtaschen aus Deutschland, aber mit unterschiedlichem Schwerpunkt.

::: vergleich
### Ortlieb
Traditionsmarke aus Heilsbronn in Bayern, seit 1982 in Deutschland gefertigt.
+ sehr großes Sortiment: Packtaschen, Bikepacking, Lenkertaschen, Zubehör
+ verschweißte Nähte, wasserdicht und sehr robust
+ Ersatzteile für fast alle Modelle, laut Händlern 5 Jahre Garantie
- eher auf Haltbarkeit als auf minimales Gewicht ausgelegt
Typisch: Radreisen, Pendeln, Bikepacking mit Langlebigkeit im Fokus
### Cyclite
Junge Marke aus Grassau am Chiemsee, spezialisiert auf Bikepacking.
+ sehr leicht, sportlich und modern
+ eigenes leichtes Nylon-Ripstop-Gewebe, verschweißt und wasserdicht
+ durchdachtes System aus Lenker-, Rahmen- und Satteltaschen
- nur Bikepacking-Taschen, keine klassischen Packtaschen
Typisch: Gravel, Rennrad, leichte und schnelle Touren
:::

## Ortlieb-Ersatzteile im Laden

Ortlieb-Taschen sind auf ein langes Leben ausgelegt und lassen sich reparieren. **Ersatzteile für Ortlieb führen wir im Laden.** Bricht zum Beispiel ein Haken am Befestigungssystem oder geht eine Schnalle kaputt, muss der Kunde nicht gleich eine neue Tasche kaufen.

> Praxis: Frag bei Ortlieb-Kunden nach, ob etwas an ihrer alten Tasche kaputt ist. Ein Ersatzteil aus dem Laden ist oft die schnellste und günstigste Lösung.

## Welche Marke für wen?

- **Viel Gepäck, Radreise, Packtaschen am Gepäckträger:** Ortlieb, denn Cyclite bietet keine Packtaschen.
- **Langlebigkeit und Reparierbarkeit im Vordergrund:** Ortlieb.
- **Leichtes, sportliches Bikepacking am Gravelbike oder Rennrad:** Cyclite ist eine gute Wahl, Ortlieb hat aber auch Bikepacking-Taschen.

> Merke: Beide Marken bauen wasserdichte, verschweißte Taschen. Der Unterschied liegt vor allem im Schwerpunkt: Ortlieb ist der robuste Allrounder mit riesigem Sortiment, Cyclite der leichte Bikepacking-Spezialist.
`,
    },
  ],

  quiz: [
    {
      lektion: 'systeme',
      situation: 'Ein Kunde plant eine dreiwöchige Radreise auf Radwegen mit Zelt und Kocher. Sein Trekkingrad hat einen stabilen Gepäckträger.',
      frage: 'Welches Taschensystem passt am besten?',
      antworten: ['Packtaschen am Gepäckträger', 'Nur eine Oberrohrtasche', 'Eine kleine Satteltasche', 'Ein Rucksack'],
      richtig: 0,
      erklaerung: 'Packtaschen bieten viel Platz und lassen sich leicht packen. Mit Gepäckträger und viel Gepäck auf Asphalt sind sie ideal.',
    },
    {
      lektion: 'systeme',
      situation: 'Eine Kundin fährt ein Gravelbike ohne Gepäckträger und will eine leichte Overnighter-Tour auf Schotterwegen machen.',
      frage: 'Was empfiehlst du?',
      antworten: ['Bikepacking-Taschen', 'Packtaschen mit Gepäckträger nachrüsten, egal wie schwer', 'Einen großen Trekkingrucksack', 'Einen Fahrradanhänger'],
      richtig: 0,
      erklaerung: 'Bikepacking-Taschen sind leicht, schmal und passen an Räder ohne Gepäckträger. Im Gelände spielen sie ihre Stärken aus.',
    },
    {
      lektion: 'systeme',
      frage: 'Was ist ein Nachteil von Bikepacking-Taschen gegenüber Packtaschen?',
      antworten: [
        'Weniger Platz, und das Packen braucht Übung',
        'Sie brauchen immer einen Gepäckträger',
        'Sie sind schwerer',
        'Sie haben mehr Luftwiderstand',
      ],
      richtig: 0,
      erklaerung: 'Bikepacking-Taschen sind leicht und schmal, bieten aber weniger Volumen als Packtaschen.',
    },
    {
      lektion: 'taschen',
      frage: 'Was gehört typischerweise in die Lenkerrolle?',
      antworten: [
        'Leichtes, sperriges Gepäck wie Schlafsack, Isomatte oder Zelt',
        'Werkzeug und Wasser',
        'Nur das Handy',
        'Schwere Konservendosen',
      ],
      richtig: 0,
      erklaerung: 'Vorn am Lenker sollte nur Leichtes sein, sonst lenkt sich das Rad schwerfällig.',
    },
    {
      lektion: 'taschen',
      frage: 'Wofür ist eine Oberrohrtasche gedacht?',
      antworten: [
        'Für Snacks, Handy und Powerbank, an die man während der Fahrt kommt',
        'Für das Zelt',
        'Für den Schlafsack',
        'Für zwei Liter Wasser',
      ],
      richtig: 0,
      erklaerung: 'Die Oberrohrtasche sitzt direkt hinter dem Vorbau und ist während der Fahrt erreichbar.',
    },
    {
      lektion: 'taschen',
      situation: 'Ein Kunde möchte eine Rahmentasche, aber weiterhin zwei Trinkflaschen im Rahmen fahren.',
      frage: 'Welche Tasche empfiehlst du?',
      antworten: ['Eine halbe Rahmentasche', 'Eine volle Rahmentasche', 'Eine Lenkerrolle statt Rahmentasche', 'Gar keine'],
      richtig: 0,
      erklaerung: 'Halbe Rahmentaschen füllen nur den oberen Teil des Rahmendreiecks und lassen Platz für Flaschenhalter.',
    },
    {
      lektion: 'taschen',
      situation: 'Ein Kunde fährt ein Mountainbike mit absenkbarer Sattelstütze und will eine große Satteltasche.',
      frage: 'Worauf weist du ihn hin?',
      antworten: [
        'Viele Satteltaschen passen an Variostützen nicht oder nur eingeschränkt, das muss vorher geprüft werden',
        'Variostützen sind für Satteltaschen besonders gut geeignet',
        'Er muss die Stütze immer ganz abgesenkt fahren',
        'Darauf muss er nicht achten',
      ],
      richtig: 0,
      erklaerung: 'Beim Absenken der Stütze ist der Platz für die Tasche weg. Es gibt spezielle Lösungen, aber nicht jede Tasche passt.',
    },
    {
      lektion: 'taschen',
      frage: 'Was braucht man für Gabeltaschen?',
      antworten: [
        'Gewindeösen an der Gabel oder passende Halterungen',
        'Einen Gepäckträger hinten',
        'Einen Rennlenker',
        'Eine Variostütze',
      ],
      richtig: 0,
      erklaerung: 'Gabeltaschen werden an Gewindeösen oder mit speziellen Halterungen an der Gabel befestigt.',
    },
    {
      lektion: 'taschen',
      frage: 'Worauf musst du bei einer Lenkerrolle an einem Rad mit Federgabel achten?',
      antworten: [
        'Auf genug Abstand zum Vorderrad, auch beim Einfedern',
        'Auf die Farbe der Gabel',
        'Dass die Rolle möglichst schwer ist',
        'Auf nichts Besonderes',
      ],
      richtig: 0,
      erklaerung: 'Beim Einfedern kommt das Rad näher an die Rolle. Schleift sie am Reifen, wird es gefährlich.',
    },
    {
      lektion: 'packen',
      frage: 'Wohin gehören schwere Sachen beim Bikepacking?',
      antworten: [
        'In die Rahmentasche, tief und mittig',
        'In die Lenkerrolle',
        'Ganz hinten in die Satteltasche',
        'In die Oberrohrtasche',
      ],
      richtig: 0,
      erklaerung: 'Tief und mittig bleibt das Rad stabil und lässt sich gut lenken.',
    },
    {
      lektion: 'packen',
      situation: 'Eine Kundin erzählt, dass ihre volle Satteltasche bei jeder Pedalumdrehung hin und her schaukelt.',
      frage: 'Was rätst du ihr?',
      antworten: [
        'Nicht überladen, schwerere Sachen nach vorn an die Sattelstütze und Riemen fest anziehen',
        'Noch mehr hineinpacken, dann wird sie stabiler',
        'Schwere Sachen ganz nach hinten packen',
        'Die Riemen lockern',
      ],
      richtig: 0,
      erklaerung: 'Eine zu volle, hinten schwere Satteltasche schaukelt. Weniger Gewicht, Schweres nach vorn und feste Riemen helfen.',
    },
    {
      lektion: 'packen',
      frage: 'Wie belädt man Packtaschen am Gepäckträger richtig?',
      antworten: [
        'Links und rechts gleich schwer, Schweres nach unten',
        'Alles auf eine Seite',
        'Schweres ganz oben',
        'Hauptsache, die Taschen sind voll',
      ],
      richtig: 0,
      erklaerung: 'Gleichmäßige Verteilung und ein tiefer Schwerpunkt sorgen dafür, dass das Rad stabil fährt.',
    },
    {
      lektion: 'packen',
      frage: 'Wozu klebt man Schutzfolie an den Rahmen?',
      antworten: [
        'Damit Taschen und Riemen den Lack nicht durchscheuern',
        'Damit die Tasche besser hält',
        'Für bessere Aerodynamik',
        'Damit das Rad leichter wird',
      ],
      richtig: 0,
      erklaerung: 'An den Kontaktstellen reiben Taschen und Riemen. Die Folie schützt den Lack.',
    },
    {
      lektion: 'wasserdicht',
      frage: 'Woran erkennt man eine wirklich wasserdichte Radtasche?',
      antworten: [
        'Verschweißte Nähte und ein Rollverschluss',
        'Ein besonders großer Reißverschluss',
        'Eine dunkle Farbe',
        'Ein Netzfach außen',
      ],
      richtig: 0,
      erklaerung: 'Genähte Taschen mit Reißverschluss sind meist nur wasserabweisend. Verschweißt und mit Rollverschluss bleiben sie dicht.',
    },
    {
      lektion: 'wasserdicht',
      frage: 'Was solltest du einem Kunden für Schlafsack und Elektronik zusätzlich empfehlen, auch bei wasserdichten Taschen?',
      antworten: ['Packsäcke', 'Nichts, wasserdicht ist wasserdicht', 'Eine Plastiktüte mit Loch', 'Einen größeren Rahmen'],
      richtig: 0,
      erklaerung: 'Packsäcke sind eine zusätzliche Sicherheit und schaffen Ordnung in den Taschen.',
    },
    {
      lektion: 'wasserdicht',
      frage: 'Was solltest du vor der Beratung zu Bikepacking-Taschen über das Rad wissen?',
      antworten: [
        'Rahmengröße und Form, Gepäckträger, Gewindeösen, Federgabel, Variostütze und Lenkerform',
        'Nur die Farbe des Rades',
        'Nur die Reifenbreite',
        'Nichts, alle Taschen passen an alle Räder',
      ],
      richtig: 0,
      erklaerung: 'Bei Bikepacking-Taschen entscheidet das Rad mit. Am besten Fotos ansehen oder das Rad zur Anprobe mitbringen lassen.',
    },
    {
      lektion: 'marken',
      frage: 'Was ist der wichtigste Unterschied zwischen Ortlieb und Cyclite?',
      antworten: [
        'Ortlieb hat ein riesiges Sortiment inklusive Packtaschen, Cyclite ist auf leichte Bikepacking-Taschen spezialisiert',
        'Nur Cyclite-Taschen sind wasserdicht',
        'Ortlieb stellt nur Rucksäcke her',
        'Es gibt keinen Unterschied',
      ],
      richtig: 0,
      erklaerung: 'Beide bauen wasserdichte, verschweißte Taschen. Ortlieb ist der robuste Allrounder, Cyclite der leichte Bikepacking-Spezialist.',
    },
    {
      lektion: 'marken',
      situation: 'Ein Kunde kommt mit seiner alten Ortlieb-Packtasche. Ein Haken am Befestigungssystem ist gebrochen.',
      frage: 'Was bietest du ihm an?',
      antworten: [
        'Ein passendes Ersatzteil, Ortlieb-Ersatzteile führen wir im Laden',
        'Er muss eine komplett neue Tasche kaufen',
        'Den Haken mit Klebeband fixieren',
        'Die Tasche wegwerfen',
      ],
      richtig: 0,
      erklaerung: 'Ortlieb-Taschen sind reparierbar. Mit einem Ersatzteil aus dem Laden ist die Tasche schnell und günstig wieder einsatzbereit.',
    },
    {
      lektion: 'marken',
      situation: 'Ein Paar plant eine lange Radreise mit Packtaschen am Gepäckträger.',
      frage: 'Welche der beiden Marken kommt dafür infrage?',
      antworten: ['Ortlieb', 'Cyclite', 'Beide gleichermaßen', 'Keine von beiden'],
      richtig: 0,
      erklaerung: 'Cyclite bietet keine klassischen Packtaschen. Ortlieb hat ein großes Sortiment an Packtaschen für Gepäckträger.',
    },
    {
      lektion: 'marken',
      situation: 'Eine Kundin fährt Gravel-Events und sucht ein möglichst leichtes, sportliches Taschensystem für ihr Gravelbike.',
      frage: 'Welche Marke passt zu ihrem Schwerpunkt besonders gut?',
      antworten: [
        'Cyclite, spezialisiert auf leichtes Bikepacking',
        'Nur Packtaschen am Gepäckträger',
        'Eine schwere Reisetasche',
        'Gar keine Taschen',
      ],
      richtig: 0,
      erklaerung: 'Cyclite konzentriert sich auf leichte, sportliche Bikepacking-Taschen. Ortlieb hat zwar auch Bikepacking-Taschen, legt den Fokus aber eher auf Robustheit.',
    },
    {
      lektion: 'marken',
      frage: 'Woher kommt Ortlieb?',
      antworten: ['Aus Heilsbronn in Bayern, seit 1982 in Deutschland gefertigt', 'Aus den USA', 'Aus Grassau am Chiemsee, gegründet vor wenigen Jahren', 'Aus Skandinavien'],
      richtig: 0,
      erklaerung: 'Ortlieb fertigt seit 1982 in Heilsbronn. Cyclite ist die junge Marke aus Grassau am Chiemsee.',
    },
  ],
};
