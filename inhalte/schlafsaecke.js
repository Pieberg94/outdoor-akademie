// Modul: Schlafsäcke beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'schlafsaecke',
  titel: 'Schlafsäcke beraten',
  kurz: 'Temperaturangaben, Daune oder Kunstfaser, Form und Pflege',
  symbol: '🛌',
  status: 'Entwurf',
  beschreibung:
    'Wer nachts friert, hat keinen Spaß an der Tour. So findest du mit dem Kunden den Schlafsack, der zu Temperatur, Gepäck und Kälteempfinden passt.',

  lektionen: [
    {
      id: 'temperatur',
      titel: 'Temperaturangaben verstehen',
      minuten: 5,
      text: `
Die wichtigste Frage beim Schlafsack: Wie kalt wird es nachts? Die Temperaturangaben der Hersteller werden nach der Norm **EN ISO 23537** im Labor gemessen. Dadurch lassen sich Schlafsäcke verschiedener Marken vergleichen.

## Die drei Werte

- **Komfort:** Bei dieser Temperatur friert eine Standardfrau in entspannter Liegehaltung nicht.
- **Limit:** Bei dieser Temperatur schläft ein Standardmann zusammengerollt gerade noch, ohne zu frieren.
- **Extrem:** Bei dieser Temperatur übersteht eine Standardfrau einige Stunden, aber mit Gefahr einer Unterkühlung. Das ist **kein Wert zum Planen**, sondern ein Notfallwert.

[bild: schlafsack-temperatur]

## Welcher Wert für wen?

- **Frauen und Kälteempfindliche** orientieren sich am **Komfortwert**.
- **Männer** liegen meist zwischen Komfort und Limit.
- Den **Extremwert** nie für die Planung verwenden.

> Merke: Die Normwerte gelten mit passender Isomatte, langer Unterwäsche und Mütze. Ohne gute Matte friert man auch im besten Schlafsack.

> Tipp: Frag den Kunden, ob er schnell friert. Jeder Mensch empfindet Kälte anders, und Müdigkeit, Hunger oder nasse Kleidung machen es schlimmer.
`,
    },
    {
      id: 'fuellung',
      titel: 'Daune oder Kunstfaser',
      minuten: 5,
      text: `
Die Füllung entscheidet über Wärme, Gewicht, Packmaß und darüber, wie der Schlafsack mit Feuchtigkeit klarkommt.

::: vergleich
### Daune
Feine Flaumfedern von Gänsen oder Enten, die viel Luft einschließen.
+ beste Wärme im Verhältnis zum Gewicht
+ sehr klein komprimierbar
+ hält bei guter Pflege viele Jahre
- isoliert nass kaum noch
- teurer, Pflege aufwendiger
Typisch: trockene Kälte, Touren mit wenig Gepäck
### Kunstfaser
Synthetische Fasern, die ähnlich wie Daune Luft einschließen.
+ wärmt auch feucht noch
+ günstiger und pflegeleicht
- schwerer und größeres Packmaß
- verliert über die Jahre schneller an Bauschkraft
Typisch: feuchtes Klima, Kanutouren, kleineres Budget
:::

## Woran man gute Daune erkennt

- **Füllkraft (cuin):** Sie gibt an, wie stark sich die Daune aufbauscht. **Je höher, desto mehr Wärme pro Gramm.** Werte um 600 cuin sind gut, ab etwa 800 cuin sehr hochwertig.
- **Daunen-Federn-Verhältnis:** zum Beispiel 90/10. Je mehr Daune, desto leichter und wärmer.
- **Herkunft:** Zertifikate wie der Responsible Down Standard (RDS) stehen für Daune aus kontrollierter Tierhaltung.

> Praxis: Für Skandinavien, Kanu oder den Herbst mit viel Feuchtigkeit ist Kunstfaser oft die sicherere Wahl. Wer jedes Gramm zählt und eher trocken unterwegs ist, wird mit Daune glücklich.
`,
    },
    {
      id: 'form',
      titel: 'Form, Größe und Details',
      minuten: 4,
      text: `
## Die Form

::: vergleich
### Mumienschlafsack
Eng geschnitten, zum Kopf hin mit Kapuze.
+ wärmer, weil weniger Luft aufgeheizt werden muss
+ leichter und kleiner verpackt
- weniger Bewegungsfreiheit
Typisch: Trekking, Bergtouren, kühle Nächte
### Deckenschlafsack
Rechteckig, oft komplett zu öffnen.
+ viel Platz und bequem
+ lässt sich als Decke nutzen
- kälter und größer verpackt
Typisch: Camping, Sommer, Auto
### Quilt
Ein Schlafsack ohne Rückenteil, meist auch ohne Kapuze. Er wird mit Riemen an der Isomatte befestigt.
+ leichter und kleiner verpackt
+ viel Bewegungsfreiheit, auch als Decke nutzbar
- bei Wind und Kälte kann es seitlich ziehen
- braucht eine gut isolierende Matte und eine Mütze
Typisch: Ultraleicht, Sommer bis Herbst
:::

## Warum ein Quilt funktioniert

Unter dem Körper wird die Füllung eines Schlafsacks ohnehin platt gedrückt und wärmt dort kaum. Der Quilt lässt dieses Rückenteil einfach weg und spart so Gewicht. Die Wärme von unten kommt dann **allein von der Isomatte**.

> Merke: Ein Quilt ist nur so warm wie die Matte darunter. Wer einen Quilt verkauft, sollte die Matte immer mit ansprechen.

## Die richtige Größe

Hersteller geben an, bis zu welcher Körpergröße ein Schlafsack passt. **Zu groß** heißt: mehr Luft, die aufgewärmt werden muss, der Schlafsack bleibt kälter. **Zu klein** heißt: Die Füllung wird an Kopf und Füßen zusammengedrückt und wärmt dort nicht mehr.

## Details, die warm halten

- **Wärmekragen:** ein gefütterter Schlauch am Hals, der warme Luft im Schlafsack hält.
- **Kapuze mit Kordelzug:** über den Kopf geht viel Wärme verloren.
- **Abdeckleiste am Reißverschluss:** verhindert, dass Kälte durch den Reißverschluss zieht.
- **Damenmodelle:** meist kürzer und an Füßen und Hüfte zusätzlich gefüllt.

> Tipp: Schlafsäcke mit Reißverschluss links und rechts lassen sich bei manchen Modellen zu einem Doppelschlafsack verbinden.
`,
    },
    {
      id: 'pflege',
      titel: 'Lagern, Pflegen und warm schlafen',
      minuten: 4,
      text: `
## Richtig lagern

Zu Hause gehört der Schlafsack **locker in einen großen Aufbewahrungssack** oder hängend in den Schrank. Der kleine Packsack ist nur für unterwegs. Dauerhaft zusammengedrückt verliert die Füllung ihre Bauschkraft und damit ihre Wärme.

> Tipp: Ein großer **Kissenbezug** ist ein guter Aufbewahrungssack für den Schrank. Der Schlafsack liegt darin locker, und der Stoff lässt Luft durch.

## Pflegen

- Nach der Tour **auslüften und trocknen** lassen.
- **Selten waschen**, nur wenn nötig. Ein Inlett (Hüttenschlafsack) hält den Schlafsack länger sauber.
- **Daune** mit speziellem Daunenwaschmittel waschen und im Trockner bei niedriger Temperatur mit ein paar **Tennisbällen** trocknen. Sie lockern die Daune wieder auf.
- **Kunstfaser** ist unkomplizierter, trotzdem das Pflegeetikett beachten.

## Tipps für eine warme Nacht

- Vor dem Schlafen etwas Warmes essen oder trinken.
- **Trockene** Kleidung und Socken anziehen, nie in nassen Sachen schlafen.
- Mütze auf, wenn es kalt wird.
- Eine gute **Isomatte** ist genauso wichtig wie der Schlafsack.

> Praxis: Ein Inlett ist eine sinnvolle Ergänzung. Es schützt den Schlafsack vor Schmutz und bringt zusätzlich etwas Wärme. Mehr dazu in der nächsten Lektion.
`,
    },
    {
      id: 'huettenschlafsack',
      titel: 'Hüttenschlafsack (Inlett)',
      minuten: 4,
      text: `
Ein **Inlett** wird auch **Hüttenschlafsack** genannt. Es ist ein dünner Stoffschlafsack ohne Füllung.

## Wofür man ihn braucht

- **Auf Hütten:** Auf Alpenvereinshütten ist ein Hüttenschlafsack Pflicht. Man schläft darin unter den Decken der Hütte.
- **Im Schlafsack:** Er hält den Schlafsack sauber, man muss ihn seltener waschen, und er bringt etwas zusätzliche Wärme.
- **Im Sommer und auf Reisen:** In warmen Nächten oder in Jugendherbergen reicht er oft allein.

## Die Materialien

::: vergleich
### Baumwolle
Der Klassiker.
+ günstig und robust
+ angenehm auf der Haut, pflegeleicht
- schwerer und größer verpackt
- trocknet langsam
Typisch: kleines Budget, Gewicht nicht so wichtig
### Ägyptische Baumwolle
Baumwolle mit besonders langen, feinen Fasern.
+ weicher und glatter als normale Baumwolle
+ leichter und haltbarer
- teurer als normale Baumwolle
Typisch: wer Baumwolle mag, aber mehr Komfort will
### Seide
Sehr feines Naturmaterial.
+ sehr leicht, kleinstes Packmaß
+ angenehm kühl im Sommer, wärmt trotzdem etwas
- am teuersten
- empfindlicher, schonend waschen
Typisch: Hüttentouren mit wenig Gepäck, Reisen
:::

> Praxis: Frag, wie oft und wofür der Hüttenschlafsack gebraucht wird. Für eine Hüttentour, bei der jedes Gramm zählt, lohnt sich Seide. Für gelegentliche Nutzung reicht Baumwolle.
`,
    },
  ],

  quiz: [
    {
      lektion: 'temperatur',
      frage: 'Was bedeutet der Komfortwert eines Schlafsacks?',
      antworten: [
        'Bei dieser Temperatur friert eine Standardfrau in entspannter Haltung nicht',
        'Bis zu dieser Temperatur überlebt man im Notfall',
        'Die Temperatur, bei der der Schlafsack am leichtesten ist',
        'Die höchste Temperatur, bei der man den Schlafsack nutzen darf',
      ],
      richtig: 0,
      erklaerung: 'Der Komfortwert bezieht sich auf eine Standardfrau in entspannter Liegehaltung. Kälteempfindliche richten sich nach ihm.',
    },
    {
      lektion: 'temperatur',
      frage: 'Was beschreibt der Limitwert?',
      antworten: [
        'Ein Standardmann schläft zusammengerollt gerade noch, ohne zu frieren',
        'Eine Standardfrau schläft entspannt und warm',
        'Ab dieser Temperatur wird es lebensgefährlich',
        'Die Temperatur, bis zu der man den Schlafsack waschen darf',
      ],
      richtig: 0,
      erklaerung: 'Der Limitwert gilt für einen Standardmann in zusammengerollter Haltung. Männer orientieren sich meist zwischen Komfort und Limit.',
    },
    {
      lektion: 'temperatur',
      frage: 'Darf man einen Schlafsack nach dem Extremwert auswählen?',
      antworten: [
        'Nein, der Extremwert ist ein Notfallwert mit Gefahr einer Unterkühlung',
        'Ja, das ist der wichtigste Wert',
        'Ja, aber nur im Sommer',
        'Ja, wenn man eine dicke Jacke trägt',
      ],
      richtig: 0,
      erklaerung: 'Beim Extremwert übersteht man nur einige Stunden, mit Unterkühlungsgefahr. Zum Planen nimmt man Komfort oder Limit.',
    },
    {
      lektion: 'temperatur',
      situation: 'Eine Kundin friert schnell und plant Touren mit Nachttemperaturen um 0 °C.',
      frage: 'Welchen Schlafsack empfiehlst du?',
      antworten: [
        'Einen mit Komfortwert bei etwa 0 °C oder darunter',
        'Einen mit Limitwert bei 0 °C',
        'Einen mit Extremwert bei 0 °C',
        'Einen Sommerschlafsack, sie kann ja eine Jacke anziehen',
      ],
      richtig: 0,
      erklaerung: 'Frauen und Kälteempfindliche richten sich nach dem Komfortwert. Der Limitwert gilt für einen zusammengerollten Mann.',
    },
    {
      lektion: 'temperatur',
      situation:
        'Ein Kunde beschwert sich: Sein Schlafsack hat einen Limitwert von 0 °C, trotzdem hat er bei 2 °C gefroren. Er lag auf einer dünnen Schaumstoffmatte.',
      frage: 'Was ist die wahrscheinlichste Erklärung?',
      antworten: [
        'Die Matte isoliert zu wenig, und der Limitwert bedeutet nur „gerade noch ohne zu frieren“',
        'Der Schlafsack ist sicher defekt',
        'Die Normwerte gelten nur für Daunenschlafsäcke',
        'Man friert immer, egal wie gut der Schlafsack ist',
      ],
      richtig: 0,
      erklaerung:
        'Die Normwerte gelten mit passender Isomatte, langer Unterwäsche und Mütze. Der Limitwert ist zudem schon die Grenze, an der man gerade noch nicht friert.',
    },
    {
      lektion: 'fuellung',
      frage: 'Was ist der größte Nachteil von Daune?',
      antworten: ['Nass isoliert sie kaum noch', 'Sie ist sehr schwer', 'Sie lässt sich kaum komprimieren', 'Sie wärmt schlechter als Kunstfaser'],
      richtig: 0,
      erklaerung: 'Daune bietet die beste Wärme pro Gewicht, verliert aber nass fast ihre ganze Isolation.',
    },
    {
      lektion: 'fuellung',
      situation: 'Ein Paar plant im Herbst eine zweiwöchige Kanutour in Schweden. Es wird oft feucht sein.',
      frage: 'Welche Füllung empfiehlst du?',
      antworten: ['Kunstfaser', 'Daune mit 900 cuin', 'Egal, Hauptsache leicht', 'Gar keinen Schlafsack, nur Decken'],
      richtig: 0,
      erklaerung: 'Kunstfaser wärmt auch feucht noch. Bei Kanutouren und feuchtem Klima ist sie oft die sicherere Wahl.',
    },
    {
      lektion: 'fuellung',
      frage: 'Was sagt die Füllkraft (cuin) bei Daune aus?',
      antworten: [
        'Wie stark sich die Daune aufbauscht: je höher, desto mehr Wärme pro Gramm',
        'Wie viel Gramm Daune im Schlafsack stecken',
        'Wie wasserdicht die Daune ist',
        'Wie alt die Daune ist',
      ],
      richtig: 0,
      erklaerung: 'Hohe Füllkraft heißt: Die Daune schließt mehr Luft ein und wärmt bei gleichem Gewicht besser. Ab etwa 800 cuin gilt sie als sehr hochwertig.',
    },
    {
      lektion: 'fuellung',
      situation: 'Ein Kunde ist meist bei trockener Kälte unterwegs und zählt beim Gepäck jedes Gramm.',
      frage: 'Welche Füllung passt am besten?',
      antworten: ['Daune', 'Kunstfaser', 'Baumwolle', 'Fleece'],
      richtig: 0,
      erklaerung: 'Daune hat die beste Wärme im Verhältnis zum Gewicht und lässt sich sehr klein packen. Bei trockener Kälte spielt sie ihre Stärken aus.',
    },
    {
      lektion: 'form',
      frage: 'Warum ist ein Mumienschlafsack wärmer als ein Deckenschlafsack?',
      antworten: [
        'Er ist enger geschnitten, es muss weniger Luft aufgewärmt werden',
        'Er hat immer eine dickere Füllung',
        'Er ist immer aus Daune',
        'Er ist schwarz und nimmt mehr Wärme auf',
      ],
      richtig: 0,
      erklaerung: 'Weniger Luft im Schlafsack heißt weniger Raum, den der Körper aufheizen muss. Dazu kommt die Kapuze.',
    },
    {
      lektion: 'form',
      frage: 'Was passiert, wenn ein Schlafsack deutlich zu groß ist?',
      antworten: [
        'Es muss mehr Luft aufgewärmt werden, der Schlafsack bleibt kälter',
        'Er wird dadurch wärmer',
        'Die Füllung wird zusammengedrückt',
        'Nichts, die Größe spielt keine Rolle',
      ],
      richtig: 0,
      erklaerung: 'Zu groß heißt zu viel Luft. Zu klein heißt, die Füllung wird an Kopf und Füßen zusammengedrückt. Beides kostet Wärme.',
    },
    {
      lektion: 'form',
      frage: 'Wozu dient der Wärmekragen?',
      antworten: [
        'Er hält am Hals die warme Luft im Schlafsack',
        'Er ersetzt das Kopfkissen',
        'Er schützt den Reißverschluss vor Schmutz',
        'Er macht den Schlafsack leichter',
      ],
      richtig: 0,
      erklaerung: 'Der gefütterte Schlauch am Hals verhindert, dass bei jeder Bewegung warme Luft aus dem Schlafsack entweicht.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie lagert man einen Schlafsack zu Hause richtig?',
      antworten: [
        'Locker in einem großen Aufbewahrungssack oder hängend',
        'Fest gepresst im kleinen Packsack',
        'Feucht im Keller',
        'Unter dem Bett mit Gewicht darauf',
      ],
      richtig: 0,
      erklaerung: 'Dauerhaft zusammengedrückt verliert die Füllung ihre Bauschkraft. Der kleine Packsack ist nur für unterwegs.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie trocknet man einen gewaschenen Daunenschlafsack am besten?',
      antworten: [
        'Im Trockner bei niedriger Temperatur mit ein paar Tennisbällen',
        'In der prallen Sonne zusammengerollt',
        'Auf der Heizung',
        'Gar nicht, die Daune trocknet im Packsack',
      ],
      richtig: 0,
      erklaerung: 'Die Tennisbälle lockern die Daune wieder auf, damit sie nicht verklumpt und ihre Bauschkraft zurückbekommt.',
    },
    {
      lektion: 'pflege',
      frage: 'Welchen Vorteil hat ein Inlett?',
      antworten: [
        'Es hält den Schlafsack sauber und bringt etwas zusätzliche Wärme',
        'Es macht den Schlafsack wasserdicht',
        'Es ersetzt die Isomatte',
        'Es macht den Schlafsack kleiner',
      ],
      richtig: 0,
      erklaerung: 'Ein Inlett schützt vor Schmutz, sodass man seltener waschen muss, und wärmt zusätzlich ein wenig.',
    },
    {
      lektion: 'pflege',
      frage: 'Was hilft für eine warme Nacht im Schlafsack?',
      antworten: [
        'Trockene Kleidung anziehen, vorher etwas Warmes essen und eine gute Isomatte nutzen',
        'In den nassen Wandersachen schlafen, die trocknen dann',
        'Möglichst viele Schichten, auch nasse, anbehalten',
        'Den Schlafsack weit offen lassen',
      ],
      richtig: 0,
      erklaerung: 'Nasse Kleidung kühlt aus. Trockene Sachen, Energie durch Essen und eine gut isolierende Matte machen den Unterschied.',
    },
    {
      lektion: 'form',
      frage: 'Was ist ein Quilt?',
      antworten: [
        'Ein Schlafsack ohne Rückenteil, der mit Riemen an der Isomatte befestigt wird',
        'Ein besonders dicker Winterschlafsack',
        'Ein Schlafsack für zwei Personen',
        'Eine Isomatte mit Füllung',
      ],
      richtig: 0,
      erklaerung: 'Der Quilt lässt das Rückenteil weg, weil die Füllung unter dem Körper ohnehin platt gedrückt wird. Das spart Gewicht.',
    },
    {
      lektion: 'form',
      situation: 'Ein Ultraleicht-Wanderer will für Sommer- und Herbsttouren möglichst viel Gewicht sparen und mag viel Bewegungsfreiheit.',
      frage: 'Was bietest du ihm an?',
      antworten: [
        'Einen Quilt, zusammen mit einer gut isolierenden Matte',
        'Einen schweren Deckenschlafsack',
        'Einen Winterschlafsack mit Extrem −30 °C',
        'Nur einen Hüttenschlafsack aus Baumwolle',
      ],
      richtig: 0,
      erklaerung: 'Ein Quilt ist leicht, klein und bietet viel Bewegungsfreiheit. Weil die Wärme von unten allein von der Matte kommt, gehört eine gute Matte dazu.',
    },
    {
      lektion: 'form',
      frage: 'Was ist ein typischer Nachteil eines Quilts?',
      antworten: [
        'Bei Wind und Kälte kann es seitlich ziehen, und er braucht eine gute Matte',
        'Er ist schwerer als ein Mumienschlafsack',
        'Er hat ein riesiges Packmaß',
        'Er lässt sich nicht als Decke nutzen',
      ],
      richtig: 0,
      erklaerung: 'Ohne geschlossenes Rückenteil kann Zugluft hereinkommen. Die Isolation nach unten übernimmt allein die Matte.',
    },
    {
      lektion: 'pflege',
      frage: 'Welcher einfache Trick eignet sich, um einen Schlafsack im Schrank zu lagern?',
      antworten: [
        'Locker in einem großen Kissenbezug',
        'Fest im kleinen Kompressionssack',
        'In einer luftdichten Plastiktüte',
        'Gefaltet unter der Matratze',
      ],
      richtig: 0,
      erklaerung: 'Im Kissenbezug liegt der Schlafsack locker, und der Stoff lässt Luft durch. So bleibt die Bauschkraft erhalten.',
    },
    {
      lektion: 'huettenschlafsack',
      frage: 'Wie nennt man ein Inlett noch?',
      antworten: ['Hüttenschlafsack', 'Biwaksack', 'Quilt', 'Kompressionssack'],
      richtig: 0,
      erklaerung: 'Inlett und Hüttenschlafsack meinen dasselbe: einen dünnen Stoffschlafsack ohne Füllung.',
    },
    {
      lektion: 'huettenschlafsack',
      situation: 'Ein Kunde plant seine erste Tour mit Übernachtung auf Alpenvereinshütten und fragt, was er zum Schlafen braucht.',
      frage: 'Was sagst du ihm?',
      antworten: [
        'Einen Hüttenschlafsack, der ist auf Alpenvereinshütten Pflicht',
        'Einen dicken Winterschlafsack',
        'Gar nichts, auf der Hütte gibt es alles',
        'Eine Isomatte und ein Zelt',
      ],
      richtig: 0,
      erklaerung: 'Auf Alpenvereinshütten ist ein Hüttenschlafsack Pflicht. Man schläft darin unter den Decken der Hütte.',
    },
    {
      lektion: 'huettenschlafsack',
      frage: 'Was unterscheidet ägyptische Baumwolle von normaler Baumwolle?',
      antworten: [
        'Besonders lange, feine Fasern: weicher, glatter, leichter und haltbarer',
        'Sie ist schwerer und kratziger',
        'Sie ist aus Kunstfaser',
        'Es gibt keinen Unterschied',
      ],
      richtig: 0,
      erklaerung: 'Die langen, feinen Fasern machen ägyptische Baumwolle angenehmer und langlebiger, dafür ist sie teurer.',
    },
    {
      lektion: 'huettenschlafsack',
      situation: 'Eine Kundin geht auf eine mehrtägige Hüttentour und will möglichst leicht und klein packen.',
      frage: 'Welches Material empfiehlst du für den Hüttenschlafsack?',
      antworten: ['Seide', 'Normale Baumwolle', 'Fleece', 'Daune'],
      richtig: 0,
      erklaerung: 'Seide ist sehr leicht und hat das kleinste Packmaß. Dafür ist sie teurer und empfindlicher.',
    },
    {
      lektion: 'huettenschlafsack',
      frage: 'Was ist der Vorteil eines Hüttenschlafsacks aus normaler Baumwolle?',
      antworten: [
        'Günstig, robust und pflegeleicht',
        'Am leichtesten und kleinsten',
        'Trocknet am schnellsten',
        'Wärmt wie ein Daunenschlafsack',
      ],
      richtig: 0,
      erklaerung: 'Baumwolle ist günstig und robust, aber schwerer, größer verpackt und trocknet langsam.',
    },
  ],
};
