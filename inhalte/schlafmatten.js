// Modul: Schlafmatten beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'schlafmatten',
  titel: 'Schlafmatten beraten',
  kurz: 'R-Wert, Mattentypen, Größe und Pflege',
  symbol: '🏕️',
  status: 'Entwurf',
  beschreibung:
    'Die Matte ist die halbe Wärme. So erklärst du den R-Wert und findest mit dem Kunden die Matte, die zu Jahreszeit, Schlafposition und Gepäck passt.',

  lektionen: [
    {
      id: 'r-wert',
      titel: 'Isolation und R-Wert',
      minuten: 4,
      text: `
Viele Kunden unterschätzen die Matte. Dabei kommt die meiste Kälte nachts **von unten**: Die Füllung des Schlafsacks wird unter dem Körper zusammengedrückt und isoliert dort kaum noch. Die Matte muss diese Arbeit übernehmen.

## Der R-Wert

Der **R-Wert** gibt an, wie gut eine Matte gegen Kälte vom Boden isoliert. **Je höher, desto wärmer.** Seit es den einheitlichen Prüfstandard **ASTM F3340** gibt, sind die Werte verschiedener Marken gut vergleichbar.

[bild: r-wert-skala]

| Einsatz | R-Wert (grob) |
|---|---|
| Sommer | bis etwa 2 |
| Frühling bis Herbst | etwa 2 bis 4 |
| Winter, Schnee | ab etwa 4 |

> Merke: Die R-Werte zweier übereinanderliegender Matten addieren sich ungefähr. Eine Schaumstoffmatte unter einer Luftmatte macht sie wintertauglicher und schützt zusätzlich vor Löchern.

> Tipp: Wer schnell friert, wählt lieber einen etwas höheren R-Wert. Ein Schlafsack kann nur so warm halten, wie die Matte es von unten zulässt.
`,
    },
    {
      id: 'typen',
      titel: 'Die drei Mattentypen',
      minuten: 5,
      text: `
::: vergleich
### Schaumstoffmatte
Geschlossenzelliger Schaum, gerollt oder als Faltmatte.
+ kann nicht platzen oder Luft verlieren
+ günstig und robust
- großes Packmaß, wenig Komfort
- eher niedriger R-Wert
Typisch: Pfadfinder, Kinder, Unterlage unter einer Luftmatte
### Selbstaufblasende Matte
Offenzelliger Schaum in einer luftdichten Hülle, der sich beim Öffnen des Ventils selbst mit Luft füllt.
+ guter Komfort und gute Isolation
+ etwas unempfindlicher als reine Luftmatten
- schwerer, größeres Packmaß
Typisch: Camping, Trekking, wenn Gewicht nicht an erster Stelle steht
### Luftmatte
Luftkammern, oft mit Isolationsfüllung oder Reflexionsfolie.
+ sehr klein und leicht
+ hoher Komfort, teils sehr hohe R-Werte
- Gefahr durch spitze Steine und Dornen
- Aufblasen dauert, manche Modelle rascheln
Typisch: Trekking mit wenig Gepäck, Ultraleicht
:::

> Praxis: Frag nach Gepäck, Einsatz und Budget. Wer im Kanu oder Auto unterwegs ist, kann zu einer dicken selbstaufblasenden Matte greifen. Wer alles auf dem Rücken trägt, ist mit einer Luftmatte meist besser bedient.
`,
    },
    {
      id: 'groesse',
      titel: 'Größe, Dicke und Ventile',
      minuten: 4,
      text: `
## Länge und Breite

- **Länge:** Die Matte sollte mindestens so lang sein wie der Kunde groß ist, damit Kopf und Füße nicht auf dem kalten Boden liegen.
- **Breite:** Standardmatten sind recht schmal. Für breite Schultern oder unruhige Schläfer gibt es **breite Varianten**.
- **Form:** Mumienförmige Matten sparen Gewicht, rechteckige bieten mehr Platz.

## Dicke und Schlafposition

**Seitenschläfer** brauchen eine dickere Matte, weil Hüfte und Schulter tiefer einsinken. Ist die Matte zu dünn, liegen sie auf dem Boden auf und bekommen Druckstellen.

> Praxis: Lass den Kunden die Matte im Laden aufgeblasen ausprobieren, am besten in seiner üblichen Schlafposition.

## Ventile und Aufblasen

- Moderne Ventile haben einen **getrennten Ein- und Auslass**. So geht das Aufpumpen leichter und das Entleeren schneller.
- Luftmatten besser mit einem **Pumpsack** statt mit dem Mund aufblasen. Atemluft bringt Feuchtigkeit in die Matte. Das kann zu Schimmel führen und bei Kälte die Isolation verschlechtern.
`,
    },
    {
      id: 'pflege',
      titel: 'Pflege, Reparatur und Lagerung',
      minuten: 3,
      text: `
## Unterwegs

- Den Platz vor dem Aufbauen von **spitzen Steinen, Ästen und Dornen** befreien.
- Ein **Reparaturset** mit Flicken gehört bei Luftmatten immer ins Gepäck.

## Ein Loch finden

1. Matte fest aufblasen.
2. Abschnittsweise in Wasser tauchen oder mit Seifenwasser einstreichen.
3. Wo **Bläschen** aufsteigen, ist das Loch. Markieren, trocknen lassen, flicken.

## Zu Hause lagern

- **Selbstaufblasende Matten** ausgerollt und mit **offenem Ventil** lagern, zum Beispiel unter dem Bett oder hinter dem Schrank. So behält der Schaum sein Volumen.
- **Luftmatten** trocken und locker lagern.

> Tipp: Eine dünne Schaumstoffmatte unter der Luftmatte schützt vor Löchern und bringt zusätzliche Isolation.
`,
    },
  ],

  quiz: [
    {
      lektion: 'r-wert',
      frage: 'Warum ist die Isomatte für die Wärme in der Nacht so wichtig?',
      antworten: [
        'Die Schlafsackfüllung unter dem Körper wird zusammengedrückt und isoliert kaum, die Kälte kommt von unten',
        'Weil der Schlafsack sonst nass wird',
        'Die Matte ist nur für den Komfort da, nicht für die Wärme',
        'Weil Schlafsäcke unten keine Füllung haben dürfen',
      ],
      richtig: 0,
      erklaerung: 'Unter dem Körper wird die Füllung platt gedrückt. Die Matte muss die Isolation zum Boden übernehmen.',
    },
    {
      lektion: 'r-wert',
      frage: 'Was sagt der R-Wert einer Isomatte aus?',
      antworten: [
        'Wie gut sie gegen Kälte vom Boden isoliert: je höher, desto wärmer',
        'Wie robust sie gegen Löcher ist',
        'Wie viel sie wiegt',
        'Wie lange das Aufblasen dauert',
      ],
      richtig: 0,
      erklaerung: 'Der R-Wert misst den Wärmewiderstand. Ein höherer Wert heißt bessere Isolation.',
    },
    {
      lektion: 'r-wert',
      frage: 'Warum lassen sich R-Werte verschiedener Marken heute gut vergleichen?',
      antworten: [
        'Weil es den einheitlichen Prüfstandard ASTM F3340 gibt',
        'Weil alle Marken dieselbe Matte bauen',
        'Weil der R-Wert nur geschätzt wird',
        'Lassen sie sich gar nicht',
      ],
      richtig: 0,
      erklaerung: 'Mit dem gemeinsamen Standard werden alle Matten gleich gemessen, das macht die Werte vergleichbar.',
    },
    {
      lektion: 'r-wert',
      situation: 'Ein Kunde plant eine Wintertour und will auf Schnee zelten.',
      frage: 'Welchen R-Wert sollte seine Matte mindestens haben?',
      antworten: ['Etwa 4 oder mehr', 'Etwa 1', 'Etwa 2', 'Der R-Wert ist im Winter egal'],
      richtig: 0,
      erklaerung: 'Für Winter und Schnee braucht es grob einen R-Wert ab etwa 4. Wer schnell friert, wählt eher mehr.',
    },
    {
      lektion: 'r-wert',
      situation: 'Eine Kundin geht im Hochsommer auf ein Festival und zeltet auf der Wiese.',
      frage: 'Welcher R-Wert reicht in der Regel?',
      antworten: ['Bis etwa 2', 'Mindestens 6', 'Mindestens 5', 'Sie braucht gar keine Matte'],
      richtig: 0,
      erklaerung: 'Im Sommer reicht grob ein R-Wert bis etwa 2. Ganz ohne Matte wird es trotzdem kalt und unbequem.',
    },
    {
      lektion: 'r-wert',
      frage: 'Was passiert, wenn man eine Schaumstoffmatte unter eine Luftmatte legt?',
      antworten: [
        'Die R-Werte addieren sich ungefähr, und die Luftmatte ist besser vor Löchern geschützt',
        'Die Isolation wird schlechter',
        'Die Luftmatte verliert dadurch Luft',
        'Nichts, das bringt keinen Unterschied',
      ],
      richtig: 0,
      erklaerung: 'Übereinanderliegende Matten addieren ihre R-Werte grob. Die Schaumstoffmatte schützt außerdem vor spitzen Steinen.',
    },
    {
      lektion: 'typen',
      frage: 'Was ist der größte Vorteil einer Schaumstoffmatte?',
      antworten: [
        'Sie kann nicht platzen oder Luft verlieren und ist günstig',
        'Sie hat das kleinste Packmaß',
        'Sie hat den höchsten R-Wert',
        'Sie ist am bequemsten',
      ],
      richtig: 0,
      erklaerung: 'Schaumstoffmatten sind fast unkaputtbar und günstig, dafür groß und weniger bequem.',
    },
    {
      lektion: 'typen',
      frage: 'Was ist der typische Nachteil einer Luftmatte?',
      antworten: [
        'Spitze Steine und Dornen können sie beschädigen',
        'Sie ist sehr schwer',
        'Sie hat ein riesiges Packmaß',
        'Sie isoliert grundsätzlich gar nicht',
      ],
      richtig: 0,
      erklaerung: 'Luftmatten sind leicht und bequem, aber empfindlich gegen Löcher. Ein Reparaturset gehört deshalb immer dazu.',
    },
    {
      lektion: 'typen',
      situation: 'Ein Ultraleicht-Wanderer will eine bequeme Matte mit möglichst kleinem Packmaß.',
      frage: 'Welcher Mattentyp passt?',
      antworten: ['Luftmatte', 'Schaumstoffmatte', 'Dicke selbstaufblasende Campingmatte', 'Feldbett'],
      richtig: 0,
      erklaerung: 'Luftmatten sind am kleinsten und leichtesten und trotzdem bequem.',
    },
    {
      lektion: 'typen',
      situation: 'Eine Pfadfindergruppe sucht günstige, robuste Matten für Kinder.',
      frage: 'Was empfiehlst du?',
      antworten: ['Schaumstoffmatten', 'Ultraleichte Luftmatten', 'Teure Wintermatten mit R 7', 'Gar keine Matten'],
      richtig: 0,
      erklaerung: 'Schaumstoffmatten sind günstig, robust und können nicht platzen. Ideal für Gruppen und Kinder.',
    },
    {
      lektion: 'typen',
      frage: 'Wie funktioniert eine selbstaufblasende Matte?',
      antworten: [
        'Offenzelliger Schaum in einer luftdichten Hülle füllt sich beim Öffnen des Ventils selbst mit Luft',
        'Sie bläst sich mit einer eingebauten Batteriepumpe auf',
        'Sie besteht nur aus Luftkammern ohne Füllung',
        'Sie wird mit Gas gefüllt',
      ],
      richtig: 0,
      erklaerung: 'Der Schaum dehnt sich aus und zieht dabei Luft an. Zum Schluss pustet oder pumpt man meist noch etwas nach.',
    },
    {
      lektion: 'groesse',
      situation: 'Ein Kunde schläft auf der Seite und klagt auf seiner dünnen Matte über Schmerzen an der Hüfte.',
      frage: 'Was empfiehlst du?',
      antworten: ['Eine dickere Matte', 'Eine kürzere Matte', 'Eine Schaumstoffmatte mit 1 cm', 'Härter aufpumpen und auf dem Rücken schlafen'],
      richtig: 0,
      erklaerung: 'Bei Seitenschläfern sinken Hüfte und Schulter tief ein. Eine dickere Matte verhindert, dass sie auf dem Boden aufliegen.',
    },
    {
      lektion: 'groesse',
      frage: 'Warum sollte man Luftmatten mit einem Pumpsack aufblasen statt mit dem Mund?',
      antworten: [
        'Atemluft bringt Feuchtigkeit in die Matte, das kann Schimmel verursachen und die Isolation verschlechtern',
        'Weil Atemluft zu warm ist und die Matte schmilzt',
        'Weil der Pumpsack die Matte wasserdicht macht',
        'Es gibt keinen Unterschied',
      ],
      richtig: 0,
      erklaerung: 'Die Feuchtigkeit aus der Atemluft bleibt in der Matte. Bei Kälte kann sie sogar gefrieren.',
    },
    {
      lektion: 'groesse',
      frage: 'Für wen ist eine breite Mattenvariante sinnvoll?',
      antworten: [
        'Für Menschen mit breiten Schultern oder unruhigem Schlaf',
        'Nur für Kinder',
        'Für alle, die Gewicht sparen wollen',
        'Für niemanden, breite Matten sind immer kälter',
      ],
      richtig: 0,
      erklaerung: 'Standardmatten sind recht schmal. Wer breit gebaut ist oder sich viel dreht, rutscht sonst nachts herunter.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie lagert man eine selbstaufblasende Matte zu Hause?',
      antworten: [
        'Ausgerollt mit offenem Ventil',
        'Fest zusammengerollt mit geschlossenem Ventil',
        'Aufgeblasen in der prallen Sonne',
        'Gefaltet unter schweren Kisten',
      ],
      richtig: 0,
      erklaerung: 'So behält der Schaum sein Volumen und die Matte bläst sich auch nach Jahren noch gut selbst auf.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie findet man ein Loch in einer Luftmatte?',
      antworten: [
        'Aufblasen, in Wasser tauchen oder mit Seifenwasser einstreichen und nach Bläschen suchen',
        'Die Matte schütteln und horchen',
        'Die Matte in den Gefrierschrank legen',
        'Gar nicht, eine Matte mit Loch muss weg',
      ],
      richtig: 0,
      erklaerung: 'Wo Bläschen aufsteigen, entweicht Luft. Stelle markieren, trocknen lassen und mit dem Reparaturset flicken.',
    },
  ],
};
