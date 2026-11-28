// Modul: Winterjacken beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'winterjacken',
  titel: 'Winterjacken beraten',
  kurz: 'Jackentypen, Daune oder Kunstfaser, Schnitt und Pflege',
  symbol: '❄️',
  status: 'Entwurf',
  beschreibung:
    'Warm, trocken und passend zum Einsatz: So findest du mit dem Kunden die richtige Winterjacke, vom Stadtparka bis zur Isolationsjacke für die Skitour.',

  lektionen: [
    {
      id: 'typen',
      titel: 'Bedarf und Jackentypen',
      minuten: 5,
      text: `
## Die wichtigsten Fragen

- **Wofür?** Alltag und Stadt, Winterwandern, Skitour oder lange Pausen in der Kälte?
- **Aktiv oder ruhig?** Wer sich viel bewegt, produziert selbst Wärme und schwitzt. Wer steht oder sitzt, braucht viel Isolation.
- **Wie nass wird es?** Trockene Kälte oder nasser Schnee und Regen?
- **Mit Rucksack?** Dann zählen robuste Schultern und ein Schnitt, der unter den Trägern nicht stört.

## Die Jackentypen

::: vergleich
### Daunenjacke
Mit Daune gefüllt, sehr warm bei wenig Gewicht.
+ beste Wärme pro Gramm
+ klein verpackbar
- isoliert nass kaum noch
Typisch: trockene Kälte, Pausen, Reisen
### Kunstfaserjacke
Mit synthetischer Isolation gefüllt.
+ wärmt auch feucht
+ robust und pflegeleicht
- etwas schwerer und größer verpackt
Typisch: aktive Touren, feuchtes Wetter
### Doppeljacke (3-in-1)
Wetterschutzjacke mit herausnehmbarer Innenjacke.
+ beide Teile einzeln nutzbar
+ vielseitig über das Jahr
- schwerer, weniger leicht zu kombinieren
Typisch: Alltag, Allround, wer nur eine Jacke will
### Parka
Lange, warme Jacke, oft mit Kapuze und Membran.
+ wärmt auch Po und Oberschenkel
+ meist wind- und wasserdicht
- für sportliche Touren zu warm und zu lang
Typisch: Stadt, Alltag, Hunderunde
:::

> Merke: Erst klären, wie aktiv der Kunde unterwegs ist. Wer bergauf geht, schwitzt in einer dicken Daunenjacke. Wer an der Bushaltestelle steht, friert in einer dünnen Isolationsjacke.
`,
    },
    {
      id: 'isolation',
      titel: 'Daune, Kunstfaser und Steppung',
      minuten: 5,
      text: `
## Daune oder Kunstfaser?

Wie beim Schlafsack gilt: **Daune** ist unschlagbar leicht und warm, verliert aber nass ihre Isolation. **Kunstfaser** wärmt auch feucht, ist robuster und pflegeleichter, dafür schwerer.

- **Füllkraft (cuin):** Je höher, desto mehr Wärme pro Gramm Daune. Ab etwa 800 cuin gilt sie als sehr hochwertig.
- **Daunen-Federn-Verhältnis:** zum Beispiel 90/10. Mehr Daune heißt leichter und wärmer.
- **Hybridjacken:** Daune am Rumpf, Kunstfaser an Schultern, Ärmeln oder Seiten, wo Feuchtigkeit und Schweiß hinkommen.

## Wie die Füllung verteilt ist

[bild: steppung]

- **Durchgesteppt:** Außen- und Innenstoff sind direkt zusammengenäht. Leicht und günstig, aber an den Nähten ist kaum Isolation. Dort entstehen **Kältebrücken**.
- **Kammern (Box-Wall):** Stoffstege trennen die Kammern. Die Füllung ist überall gleich dick, die Jacke wärmer, aber aufwendiger gebaut.

> Tipp: Halt die Jacke gegen das Licht. Bei durchgesteppten Jacken siehst du an den Nähten, wie dünn es dort wird.
`,
    },
    {
      id: 'schnitt',
      titel: 'Schnitt, Länge und Details',
      minuten: 4,
      text: `
## Länge und Schnitt

- **Hüftlang:** sportlich, gut mit Rucksack und Klettergurt.
- **Po-bedeckend:** wärmer im Alltag, zum Beispiel als Parka.
- **Platz für Schichten:** Eine Isolationsjacke soll unter die Hardshell passen. Eine Winterjacke soll über einen Fleece passen, ohne zu spannen.

## Details, auf die es ankommt

- **Kapuze:** gut einstellbar, bei Skitouren helmtauglich.
- **Bündchen und Saum:** halten die Wärme drin und den Schnee draußen.
- **Schneefang:** bei Skijacken ein Innenbund, der Schnee von unten abhält.
- **Unterarmbelüftung:** Reißverschlüsse unter den Armen gegen Hitzestau bei Bewegung.
- **Innentaschen:** halten Handy und Akku warm. Kälte lässt Akkus schneller leer werden.
- **Zwei-Wege-Reißverschluss:** lässt sich unten öffnen, praktisch beim Sitzen und Radfahren.

## Wasserdicht oder nicht?

Die meisten **Daunen- und Isolationsjacken sind nur wasserabweisend**, nicht wasserdicht. Bei Nässe gehört eine **Hardshell** darüber, oder der Kunde wählt eine Winterjacke mit **Membran**.

> Praxis: Lass den Kunden die Arme heben und nach vorn strecken. Rutscht die Jacke am Rücken hoch oder werden die Ärmel zu kurz, passt der Schnitt nicht.
`,
    },
    {
      id: 'pflege',
      titel: 'Pflege und Lagerung',
      minuten: 3,
      text: `
## Daunenjacken pflegen

- **Selten waschen**, dann mit **Daunenwaschmittel**.
- Im **Trockner bei niedriger Temperatur mit Tennisbällen** trocknen, damit die Daune nicht verklumpt.
- **Locker und hängend lagern**, nicht dauerhaft im Packsack. Sonst verliert die Daune ihre Bauschkraft.

## Kunstfaserjacken pflegen

- Unkomplizierter: nach Pflegeetikett waschen, kein Weichspüler.
- Ebenfalls nicht dauerhaft zusammengedrückt lagern.

## Für alle Jacken

- **Imprägnierung** mit Wärme auffrischen oder nachimprägnieren, wenn Wasser nicht mehr abperlt.
- **Herkunft der Daune:** Zertifikate wie der Responsible Down Standard (RDS) stehen für kontrollierte Tierhaltung.

> Merke: Eine gut gepflegte Daunenjacke hält viele Jahre warm. Falsche Lagerung im kleinen Packsack ist der häufigste Grund, warum sie mit der Zeit „platt“ wird.
`,
    },
  ],

  quiz: [
    {
      lektion: 'typen',
      frage: 'Welche Frage ist bei Winterjacken besonders wichtig?',
      antworten: [
        'Wie aktiv der Kunde unterwegs ist',
        'Welche Farbe er im Sommer trägt',
        'Wie groß sein Kleiderschrank ist',
        'Ob er Handschuhe besitzt',
      ],
      richtig: 0,
      erklaerung: 'Wer sich viel bewegt, schwitzt und braucht weniger Isolation. Wer steht oder sitzt, braucht deutlich mehr.',
    },
    {
      lektion: 'typen',
      situation: 'Ein Kunde sucht eine warme Jacke für den Weg zur Arbeit, die Hunderunde und den Weihnachtsmarkt. Sie soll auch den Po wärmen.',
      frage: 'Welcher Jackentyp passt am besten?',
      antworten: ['Parka', 'Ultraleichte Daunenjacke zum Wandern', 'Dünne Softshell', 'Laufjacke'],
      richtig: 0,
      erklaerung: 'Ein Parka ist lang, warm und meist wind- und wasserdicht. Für Alltag und Stadt ideal.',
    },
    {
      lektion: 'typen',
      situation: 'Eine Kundin will nur eine Jacke für das ganze Jahr: im Herbst als Regenjacke, im Winter warm.',
      frage: 'Was bietest du ihr an?',
      antworten: [
        'Eine Doppeljacke (3-in-1) mit herausnehmbarer Innenjacke',
        'Eine dicke Expeditions-Daunenjacke',
        'Eine ungefütterte Windjacke',
        'Eine Weste',
      ],
      richtig: 0,
      erklaerung: 'Bei der Doppeljacke sind Wetterschutz- und Innenjacke einzeln nutzbar. So deckt eine Jacke mehrere Jahreszeiten ab.',
    },
    {
      lektion: 'typen',
      situation: 'Ein Kunde geht im Winter zügig bergauf, oft bei feuchtem Wetter.',
      frage: 'Welche Isolation passt besser?',
      antworten: ['Kunstfaser', 'Daune mit 900 cuin', 'Baumwolle', 'Gar keine, nur ein T-Shirt'],
      richtig: 0,
      erklaerung: 'Bei aktiven Touren und Feuchtigkeit wärmt Kunstfaser auch dann noch, wenn sie durch Schweiß oder Wetter feucht wird.',
    },
    {
      lektion: 'isolation',
      frage: 'Was ist der größte Nachteil von Daune?',
      antworten: ['Nass isoliert sie kaum noch', 'Sie ist sehr schwer', 'Sie wärmt schlecht', 'Sie lässt sich nicht verpacken'],
      richtig: 0,
      erklaerung: 'Daune ist leicht und sehr warm, verliert aber nass fast ihre ganze Isolation.',
    },
    {
      lektion: 'isolation',
      frage: 'Was ist eine Hybridjacke?',
      antworten: [
        'Daune am Rumpf, Kunstfaser an Stellen, wo Feuchtigkeit hinkommt',
        'Eine Jacke aus Baumwolle und Leder',
        'Eine Jacke mit Heizung',
        'Eine Jacke ohne Füllung',
      ],
      richtig: 0,
      erklaerung: 'Hybridjacken kombinieren die Wärme der Daune mit der Feuchtigkeitsresistenz der Kunstfaser an Schultern, Ärmeln oder Seiten.',
    },
    {
      lektion: 'isolation',
      frage: 'Was sind Kältebrücken bei einer durchgesteppten Daunenjacke?',
      antworten: [
        'Die Nähte, an denen Außen- und Innenstoff zusammengenäht sind und kaum Isolation ist',
        'Die Reißverschlüsse an den Taschen',
        'Die Stellen, an denen die Jacke besonders dick ist',
        'Ein Begriff für sehr kalte Wintertage',
      ],
      richtig: 0,
      erklaerung: 'An den Steppnähten liegen die Stoffe direkt aufeinander. Dort fehlt die Füllung, und Wärme geht verloren.',
    },
    {
      lektion: 'isolation',
      frage: 'Welchen Vorteil hat eine Kammerkonstruktion (Box-Wall)?',
      antworten: [
        'Die Füllung ist überall gleich dick, die Jacke ist wärmer',
        'Sie ist immer leichter',
        'Sie braucht keine Füllung',
        'Sie ist automatisch wasserdicht',
      ],
      richtig: 0,
      erklaerung: 'Stoffstege trennen die Kammern, sodass es keine dünnen Nähte gibt. Dafür ist die Bauweise aufwendiger.',
    },
    {
      lektion: 'isolation',
      frage: 'Was sagt eine Füllkraft von 800 cuin aus?',
      antworten: [
        'Die Daune ist sehr hochwertig und wärmt viel pro Gramm',
        'Die Jacke wiegt 800 Gramm',
        'Die Jacke ist bis −800 °C warm',
        'Die Jacke hat 800 Kammern',
      ],
      richtig: 0,
      erklaerung: 'Die Füllkraft beschreibt die Bauschkraft der Daune. Ab etwa 800 cuin gilt sie als sehr hochwertig.',
    },
    {
      lektion: 'schnitt',
      situation: 'Ein Kunde fragt, ob seine neue Daunenjacke auch bei Regen dicht ist.',
      frage: 'Was antwortest du?',
      antworten: [
        'Die meisten Daunenjacken sind nur wasserabweisend, bei Nässe gehört eine Hardshell darüber',
        'Ja, Daune ist immer wasserdicht',
        'Ja, wenn man sie vorher föhnt',
        'Daunenjacken darf man nie draußen tragen',
      ],
      richtig: 0,
      erklaerung: 'Isolationsjacken sind meist nur wasserabweisend. Für Nässe braucht es eine Hardshell darüber oder eine Winterjacke mit Membran.',
    },
    {
      lektion: 'schnitt',
      frage: 'Wozu dient ein Schneefang an einer Skijacke?',
      antworten: [
        'Er hält Schnee von unten ab',
        'Er sammelt Schnee zum Trinken',
        'Er ist ein Fach für Handschuhe',
        'Er macht die Jacke länger',
      ],
      richtig: 0,
      erklaerung: 'Der Schneefang ist ein Innenbund, der bei Stürzen oder im Tiefschnee Schnee von unten abhält.',
    },
    {
      lektion: 'schnitt',
      frage: 'Warum sind Innentaschen im Winter praktisch?',
      antworten: [
        'Sie halten Handy und Akku warm, Kälte leert Akkus schneller',
        'Weil Außentaschen im Winter verboten sind',
        'Damit die Jacke schwerer wird',
        'Sie haben keinen Vorteil',
      ],
      richtig: 0,
      erklaerung: 'Nah am Körper bleibt der Akku warm und hält länger.',
    },
    {
      lektion: 'schnitt',
      frage: 'Wie prüfst du, ob der Schnitt einer Winterjacke passt?',
      antworten: [
        'Arme heben und nach vorn strecken: Die Jacke darf nicht hochrutschen, die Ärmel nicht zu kurz werden',
        'Nur auf die Größe auf dem Etikett schauen',
        'Den Kunden stillstehen lassen',
        'Die Jacke offen anprobieren',
      ],
      richtig: 0,
      erklaerung: 'In Bewegung zeigt sich, ob Rücken und Ärmel lang genug sind.',
    },
    {
      lektion: 'schnitt',
      situation: 'Ein Kunde will seine Isolationsjacke unter der Regenjacke tragen.',
      frage: 'Worauf achtest du bei der Anprobe?',
      antworten: [
        'Dass beide zusammen passen und die Regenjacke genug Platz für die Isolationsjacke hat',
        'Dass die Isolationsjacke zwei Nummern größer ist als die Regenjacke',
        'Dass die Farben gleich sind',
        'Auf nichts, das passt immer',
      ],
      richtig: 0,
      erklaerung: 'Beim Schichtenprinzip müssen die Jacken zusammenpassen. Am besten beide zusammen anprobieren.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie lagert man eine Daunenjacke über den Sommer?',
      antworten: [
        'Locker und hängend, nicht im kleinen Packsack',
        'Fest zusammengepresst im Packsack',
        'Feucht im Keller',
        'Unter schweren Kisten',
      ],
      richtig: 0,
      erklaerung: 'Dauerhaft zusammengedrückt verliert die Daune ihre Bauschkraft und damit ihre Wärme.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie trocknet man eine gewaschene Daunenjacke?',
      antworten: [
        'Im Trockner bei niedriger Temperatur mit ein paar Tennisbällen',
        'Auf der Heizung',
        'Zusammengerollt in der Sonne',
        'Gar nicht, sie trocknet beim Tragen',
      ],
      richtig: 0,
      erklaerung: 'Die Tennisbälle lockern die Daune auf, damit sie nicht verklumpt.',
    },
  ],
};
