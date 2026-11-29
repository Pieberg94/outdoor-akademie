// Modul: Base Layer und Merinokleidung
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'baselayer',
  titel: 'Base Layer und Merino',
  kurz: 'Aufgabe der Basisschicht, Merino oder Synthetik, Grammatur und Pflege',
  symbol: '🐑',
  status: 'Entwurf',
  beschreibung:
    'Die Schicht direkt auf der Haut entscheidet, ob man trocken und warm bleibt. So erklärst du Merino, Synthetik und Mischgewebe und findest das passende Gewicht.',

  lektionen: [
    {
      id: 'aufgabe',
      titel: 'Was eine Basisschicht leisten muss',
      minuten: 4,
      text: `
Die Basisschicht (englisch **Base Layer**) liegt direkt auf der Haut. Ihre wichtigste Aufgabe: **Schweiß von der Haut wegleiten**, damit man nicht nass wird und auskühlt. Darüber kommen Isolationsschicht und Wetterschutz.

## Eng anliegend

Eine Basisschicht sitzt **eng**, aber ohne einzuengen. Nur wenn der Stoff Hautkontakt hat, kann er Feuchtigkeit aufnehmen und weitertransportieren. Ein weites Shirt lässt Schweiß auf der Haut stehen.

## Die Materialien

::: vergleich
### Merino
Feine Wolle vom Merinoschaf.
+ wärmt auch feucht noch
+ nimmt kaum Geruch an
+ angenehm weich auf der Haut
- trocknet langsamer, weniger robust
- teurer
Typisch: mehrtägige Touren, Reisen, Kälte
### Synthetik
Kunstfasern wie Polyester oder Polypropylen.
+ trocknet sehr schnell
+ robust und günstig
- nimmt schneller Geruch an
Typisch: schweißtreibender Sport, kurze Touren
### Mischgewebe
Merino mit Kunstfaser kombiniert, zum Beispiel Polyamid.
+ haltbarer als reines Merino
+ trocknet schneller
- etwas weniger Geruchsschutz als reines Merino
Typisch: Allround, viel Reibung durch Rucksack
:::

> Achtung: Baumwolle ist als Basisschicht ungeeignet. Sie saugt sich voll, trocknet langsam und kühlt aus.
`,
    },
    {
      id: 'merino',
      titel: 'Merino im Detail',
      minuten: 5,
      text: `
## Warum Merino nicht kratzt

Normale Schafwolle kratzt, weil die Fasern dick sind. Merinofasern sind deutlich feiner. Gemessen wird die Faserdicke in **Mikron (µm)**.

| Faserdicke | Gefühl auf der Haut |
|---|---|
| unter etwa 20 µm | weich, kratzt kaum, gut direkt auf der Haut |
| etwa 20 bis 24 µm | meist angenehm, empfindliche Haut spürt es |
| über etwa 25 µm | kratzt, eher für Pullover und Socken |

> Praxis: Sagt ein Kunde „Wolle kratzt bei mir“, lass ihn ein feines Merinoshirt anfassen. Viele sind überrascht, wie weich es ist.

## Was Merino besonders macht

- **Geruch:** Merino nimmt Schweißgeruch kaum an. Man kann es mehrere Tage tragen. Das ist ideal für Reisen und Touren mit wenig Gepäck.
- **Feuchtigkeit:** Merino nimmt viel Feuchtigkeit auf, ohne sich nass anzufühlen, und **wärmt auch feucht** noch.
- **Temperatur:** Es wärmt bei Kälte und fühlt sich bei Wärme trotzdem angenehm an.

## Die Schwachstelle

Reines Merino ist **weniger robust**. Wo Rucksackträger oder Hüftgurt reiben, können mit der Zeit dünne Stellen und Löcher entstehen. Mischgewebe mit Polyamid halten deutlich länger.

> Merke: Für viel Rucksack-Reibung lieber ein Mischgewebe empfehlen. Wer den besten Geruchsschutz will, nimmt reines Merino.
`,
    },
    {
      id: 'grammatur',
      titel: 'Grammatur und Einsatz',
      minuten: 4,
      text: `
Die **Grammatur** gibt an, wie viel ein Quadratmeter Stoff wiegt, in **Gramm pro Quadratmeter (g/m²)**. Je höher die Zahl, desto dicker und wärmer der Stoff.

[bild: grammatur]

| Grammatur | Einsatz |
|---|---|
| etwa 120 bis 160 g/m² | Sommer, schweißtreibende Touren, Reisen |
| etwa 160 bis 210 g/m² | ganzjährig, Übergangszeit |
| ab etwa 210 g/m² | Winter, Skitouren, Kälte |

## Das Sortiment

- **T-Shirts und Tops:** im Sommer oder als erste Schicht unter dem Fleece.
- **Langarmshirts:** die klassische Basisschicht für kühle Tage.
- **Lange Unterhosen:** im Winter und beim Zelten in kalten Nächten.
- **Socken:** Merinosocken halten warm, riechen kaum und polstern.
- **Mützen und Schlauchtücher:** leicht und vielseitig.

> Tipp: Ein Merinoshirt ist auch ein guter Schlafanzug für kalte Zeltnächte. Trocken und sauber hält es im Schlafsack warm.
`,
    },
    {
      id: 'pflege',
      titel: 'Pflege und Herkunft',
      minuten: 4,
      text: `
## Merino richtig pflegen

- **Oft reicht Lüften.** Merino muss viel seltener gewaschen werden als Synthetik.
- **Waschen:** im Wollprogramm oder von Hand, höchstens 30 °C, mit **Wollwaschmittel**.
- **Kein Weichspüler**, kein Bleichmittel.
- **Nicht in den Trockner**, außer das Pflegeetikett erlaubt es. Wolle kann sonst verfilzen und einlaufen.
- **Liegend trocknen**, damit sich das Shirt nicht verzieht.
- **Motten:** sauber und trocken lagern. Lavendel oder Zedernholz im Schrank helfen.

> Merke: Immer das Pflegeetikett beachten. Mischgewebe sind meist etwas unkomplizierter als reines Merino.

## Herkunft: mulesingfrei

**Mulesing** ist eine schmerzhafte Praxis, bei der Schafen Hautstücke am Hinterteil entfernt werden, um Fliegenbefall vorzubeugen. Viele Hersteller verwenden ausschließlich **mulesingfreie** Wolle. Zertifikate wie der **Responsible Wool Standard (RWS)** stehen für Tierwohl und kontrollierte Herkunft.

> Praxis: Viele Kunden fragen inzwischen nach Tierwohl. Wenn du weißt, ob ein Produkt mulesingfrei ist, schafft das Vertrauen. Welche Marken woher ihre Wolle beziehen, steht in der nächsten Lektion.
`,
    },
    {
      id: 'marken',
      titel: 'Icebreaker, Devold und Woolpower',
      minuten: 5,
      text: `
Drei bekannte Merino-Marken mit ganz unterschiedlicher Herkunft und eigenem Charakter.

::: vergleich
### Icebreaker
Gegründet 1995 in Neuseeland, eine der bekanntesten Merino-Marken.
+ Wolle vor allem von neuseeländischen Farmen, mit langjährigen Partnerschaften
+ ein großer Teil nach dem ZQ-Standard zertifiziert
+ breites Sortiment: Basisschichten, Shirts, Midlayer, Socken, Alltag
Typisch: sportliche und alltagstaugliche Merino-Kleidung
### Devold
Norwegische Traditionsmarke, seit 1853.
+ Merinowolle vor allem aus Neuseeland, dazu Uruguay
+ kräftige Wolle aus Norwegen und von den Falklandinseln
+ kauft seit 2018 direkt bei Schafzüchtern ein („Sheep to Shop“)
Typisch: robuste Wollbekleidung für Outdoor, Winter und Arbeit
### Woolpower
Aus Östersund in Schweden, früher unter dem Namen Ullfrotté bekannt.
+ Wolle aus Uruguay und dem argentinischen Teil Patagoniens
+ Frottee-Gewebe: Merino mit etwa einem Drittel Kunstfaser, sehr warm und robust
+ genäht in der eigenen Fabrik in Östersund
Typisch: Kälte, lange Winterhosen und Shirts, Expeditionen
:::

## Woher die Wolle kommt und Mulesing

- **Icebreaker:** Wolle vor allem aus Neuseeland, zum Teil aus Südafrika und Australien. **Mulesingfrei**: Laut Hersteller ist Mulesing seit 2007/2008 auf allen Lieferfarmen verboten.
- **Devold:** Wolle vor allem aus Neuseeland, dazu aus Uruguay. **Mulesingfrei**: Laut Hersteller gibt es für die gesamte Wolle ein Zertifikat.
- **Woolpower:** Wolle aus Uruguay und Patagonien (Argentinien). **Mulesingfrei**: Laut Hersteller zu 100 %, Wolle aus Australien wird bewusst nicht genutzt.

> Merke: In Neuseeland ist Mulesing gesetzlich verboten. In Australien ist es noch verbreitet. Deshalb ist die Herkunft der Wolle ein guter Hinweis, aber nur ein Zertifikat oder eine klare Herstellerangabe gibt Sicherheit.

## Was ist ZQ?

**ZQ** ist ein unabhängiger Standard für Merinowolle. Er umfasst Tierwohl, Umweltschutz, Rückverfolgbarkeit und soziale Verantwortung. Auf ZQ-Farmen ist **Mulesing nicht erlaubt**.

## Woolpower und die Gewichtsklassen

Woolpower kennzeichnet viele Produkte mit dem Stoffgewicht, zum Beispiel **200, 400 oder 600 g/m²**. Je höher die Zahl, desto dicker und wärmer. Das Frottee-Gewebe mit seinen Schlaufen auf der Innenseite hält besonders viel Luft und damit Wärme.

> Praxis: Für sehr kälteempfindliche Kunden, lange Pausen im Winter oder Wintercamping ist Woolpower eine starke Empfehlung. Für sportliche Touren und den Alltag passen Icebreaker oder Devold oft besser.
`,
    },
  ],

  quiz: [
    {
      lektion: 'aufgabe',
      frage: 'Was ist die wichtigste Aufgabe einer Basisschicht?',
      antworten: ['Schweiß von der Haut wegleiten', 'Regen abhalten', 'Vor Wind schützen', 'Möglichst locker sitzen'],
      richtig: 0,
      erklaerung: 'Die Basisschicht leitet Feuchtigkeit weg, damit man trocken bleibt und nicht auskühlt.',
    },
    {
      lektion: 'aufgabe',
      frage: 'Warum sollte eine Basisschicht eng anliegen?',
      antworten: [
        'Nur mit Hautkontakt kann sie Feuchtigkeit aufnehmen und weiterleiten',
        'Damit sie unter der Jacke besser aussieht',
        'Weil eng geschnittene Shirts billiger sind',
        'Damit sie schneller trocknet, wenn man sie auszieht',
      ],
      richtig: 0,
      erklaerung: 'Ein weites Shirt lässt den Schweiß auf der Haut stehen. Erst der Hautkontakt sorgt für den Feuchtigkeitstransport.',
    },
    {
      lektion: 'aufgabe',
      frage: 'Warum ist ein Baumwollshirt als Basisschicht ungeeignet?',
      antworten: [
        'Es saugt sich voll, trocknet langsam und kühlt aus',
        'Es ist zu warm',
        'Es ist zu leicht',
        'Baumwolle ist eine gute Basisschicht',
      ],
      richtig: 0,
      erklaerung: 'Nasse Baumwolle bleibt lange nass und entzieht dem Körper Wärme.',
    },
    {
      lektion: 'aufgabe',
      frage: 'Was ist der Vorteil von Synthetik gegenüber Merino?',
      antworten: [
        'Trocknet schneller, ist robuster und günstiger',
        'Riecht weniger',
        'Wärmt nass besser',
        'Kratzt weniger',
      ],
      richtig: 0,
      erklaerung: 'Synthetik trocknet sehr schnell und ist robust und günstig, nimmt aber schneller Geruch an.',
    },
    {
      lektion: 'merino',
      frage: 'Woran liegt es, ob Wolle kratzt?',
      antworten: [
        'An der Faserdicke: je feiner, desto weniger kratzt sie',
        'An der Farbe',
        'Am Gewicht des Shirts',
        'Ob sie gewaschen wurde',
      ],
      richtig: 0,
      erklaerung: 'Gemessen wird in Mikron. Unter etwa 20 µm kratzt Merino kaum.',
    },
    {
      lektion: 'merino',
      situation: 'Eine Kundin sagt: „Wolle kratzt bei mir immer, das ist nichts für mich.“',
      frage: 'Wie reagierst du?',
      antworten: [
        'Ein feines Merinoshirt unter etwa 20 µm zum Anfassen geben',
        'Ihr sofort ein Baumwollshirt empfehlen',
        'Ihr einen dicken Wollpullover zeigen',
        'Sagen, dass man sich an das Kratzen gewöhnt',
      ],
      richtig: 0,
      erklaerung: 'Feines Merino ist viel weicher als normale Schafwolle. Selbst anfassen überzeugt meist am besten.',
    },
    {
      lektion: 'merino',
      situation: 'Ein Kunde reist drei Wochen mit Handgepäck und kann unterwegs kaum waschen.',
      frage: 'Welches Material empfiehlst du für die Shirts?',
      antworten: ['Merino', 'Baumwolle', 'Reines Polyester', 'Leinen'],
      richtig: 0,
      erklaerung: 'Merino nimmt kaum Geruch an und lässt sich mehrere Tage tragen. Ideal für Reisen mit wenig Gepäck.',
    },
    {
      lektion: 'merino',
      frage: 'Was passiert mit Merino, wenn es feucht wird?',
      antworten: [
        'Es wärmt trotzdem noch',
        'Es wird eiskalt',
        'Es löst sich auf',
        'Es wird wasserdicht',
      ],
      richtig: 0,
      erklaerung: 'Merino nimmt viel Feuchtigkeit auf, ohne sich nass anzufühlen, und wärmt auch feucht.',
    },
    {
      lektion: 'merino',
      situation: 'Ein Kunde trägt beim Trekking einen schweren Rucksack. Sein reines Merinoshirt hat an den Schultern dünne Stellen bekommen.',
      frage: 'Was empfiehlst du ihm beim nächsten Kauf?',
      antworten: [
        'Ein Mischgewebe aus Merino und Polyamid, das ist haltbarer',
        'Ein noch feineres reines Merino',
        'Ein Baumwollshirt',
        'Das Shirt nur noch ohne Rucksack zu tragen',
      ],
      richtig: 0,
      erklaerung: 'Reines Merino ist weniger robust. Mischgewebe mit Polyamid halten der Reibung von Rucksackträgern deutlich besser stand.',
    },
    {
      lektion: 'grammatur',
      frage: 'Was gibt die Grammatur (g/m²) bei Merino an?',
      antworten: [
        'Wie viel ein Quadratmeter Stoff wiegt: je höher, desto dicker und wärmer',
        'Wie fein die Fasern sind',
        'Wie viel das ganze Shirt wiegt',
        'Wie oft man es waschen kann',
      ],
      richtig: 0,
      erklaerung: 'Die Faserfeinheit misst man in Mikron. Die Grammatur sagt etwas über Dicke und Wärme des Stoffs.',
    },
    {
      lektion: 'grammatur',
      situation: 'Eine Kundin sucht eine Basisschicht für Skitouren im Januar.',
      frage: 'Welche Grammatur passt?',
      antworten: ['Ab etwa 210 g/m²', 'Etwa 120 g/m²', 'Etwa 150 g/m²', 'Die Grammatur spielt keine Rolle'],
      richtig: 0,
      erklaerung: 'Für Winter und Kälte eignen sich dickere Stoffe ab etwa 210 g/m².',
    },
    {
      lektion: 'grammatur',
      situation: 'Ein Kunde wandert im Hochsommer und schwitzt stark.',
      frage: 'Welche Grammatur empfiehlst du für ein Merinoshirt?',
      antworten: ['Etwa 120 bis 160 g/m²', 'Ab 250 g/m²', 'Ab 210 g/m²', 'Egal, Hauptsache Merino'],
      richtig: 0,
      erklaerung: 'Leichte Stoffe um 120 bis 160 g/m² sind im Sommer angenehm und trocknen schneller.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie wäscht man Merino richtig?',
      antworten: [
        'Wollprogramm oder Handwäsche, höchstens 30 °C, mit Wollwaschmittel und ohne Weichspüler',
        'Kochwäsche mit Weichspüler',
        '60 °C und danach in den Trockner',
        'Mit Bleichmittel gegen Geruch',
      ],
      richtig: 0,
      erklaerung: 'Merino ist empfindlich. Schonend waschen, Wollwaschmittel nehmen und auf Weichspüler verzichten.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie trocknet man ein Merinoshirt am besten?',
      antworten: [
        'Liegend an der Luft',
        'Im Trockner auf heißer Stufe',
        'Auf der Heizung',
        'Nass auf einen Bügel gehängt in die Sonne',
      ],
      richtig: 0,
      erklaerung: 'Im Trockner kann Wolle verfilzen und einlaufen. Liegend trocknen verhindert, dass sich das Shirt verzieht.',
    },
    {
      lektion: 'pflege',
      frage: 'Was bedeutet „mulesingfrei“?',
      antworten: [
        'Die Wolle stammt von Schafen, bei denen keine schmerzhafte Hautentfernung am Hinterteil gemacht wurde',
        'Die Wolle ist besonders fein',
        'Die Wolle wurde ohne Wasser gewaschen',
        'Die Wolle ist zu 100 % recycelt',
      ],
      richtig: 0,
      erklaerung: 'Mulesing ist eine schmerzhafte Praxis gegen Fliegenbefall. Mulesingfreie Wolle und Zertifikate wie RWS stehen für mehr Tierwohl.',
    },
    {
      lektion: 'pflege',
      frage: 'Muss man Merino nach jedem Tragen waschen?',
      antworten: [
        'Nein, oft reicht Lüften',
        'Ja, immer sofort',
        'Ja, sonst wird es kaputt',
        'Merino darf man nie waschen',
      ],
      richtig: 0,
      erklaerung: 'Weil Merino kaum Geruch annimmt, reicht häufig Lüften. Das schont die Fasern.',
    },
    {
      lektion: 'marken',
      frage: 'Woher bezieht Woolpower seine Merinowolle?',
      antworten: [
        'Aus Uruguay und dem argentinischen Teil Patagoniens',
        'Ausschließlich aus Australien',
        'Aus Norwegen',
        'Aus Kanada',
      ],
      richtig: 0,
      erklaerung: 'Woolpower nutzt Wolle aus Uruguay und Patagonien und verzichtet bewusst auf Wolle aus Australien, wo Mulesing noch verbreitet ist.',
    },
    {
      lektion: 'marken',
      frage: 'Aus welchem Land kommt die Merinowolle von Icebreaker vor allem?',
      antworten: ['Neuseeland', 'Schweden', 'Argentinien', 'Island'],
      richtig: 0,
      erklaerung: 'Icebreaker wurde 1995 in Neuseeland gegründet und bezieht seine Wolle vor allem von neuseeländischen Farmen, zum Teil auch aus Südafrika und Australien.',
    },
    {
      lektion: 'marken',
      frage: 'Was ist Devold?',
      antworten: [
        'Eine norwegische Traditionsmarke seit 1853, die direkt bei Schafzüchtern einkauft',
        'Eine junge Marke aus Neuseeland',
        'Ein Zertifikat für Wolle',
        'Eine schwedische Armee-Marke',
      ],
      richtig: 0,
      erklaerung: 'Devold kommt aus Norwegen, gibt es seit 1853 und kauft seit 2018 mit „Sheep to Shop“ direkt bei Schafzüchtern ein.',
    },
    {
      lektion: 'marken',
      frage: 'Welche der drei Marken geben an, mulesingfrei zu sein?',
      antworten: ['Alle drei: Icebreaker, Devold und Woolpower', 'Nur Icebreaker', 'Nur Woolpower', 'Keine'],
      richtig: 0,
      erklaerung: 'Alle drei Marken geben an, nur mulesingfreie Wolle zu verwenden. Das sind Herstellerangaben, Zertifikate wie ZQ geben zusätzliche Sicherheit.',
    },
    {
      lektion: 'marken',
      frage: 'Was bedeutet das ZQ-Zertifikat bei Merinowolle?',
      antworten: [
        'Ein unabhängiger Standard für Tierwohl, Umwelt und Rückverfolgbarkeit, auf ZQ-Farmen ist Mulesing nicht erlaubt',
        'Die Wolle ist besonders dick',
        'Die Wolle kommt aus der Schweiz',
        'Die Wolle darf in den Trockner',
      ],
      richtig: 0,
      erklaerung: 'ZQ prüft unter anderem Tierwohl und Rückverfolgbarkeit. Mulesing ist auf ZQ-Farmen verboten.',
    },
    {
      lektion: 'marken',
      situation: 'Ein sehr kälteempfindlicher Kunde plant Wintercamping und sucht eine besonders warme Basisschicht.',
      frage: 'Welche Marke und welches Material passen besonders gut?',
      antworten: [
        'Woolpower mit Frottee-Gewebe in einer höheren Gewichtsklasse wie 400 g/m²',
        'Ein dünnes Sommer-T-Shirt mit 120 g/m²',
        'Ein Baumwollshirt',
        'Gar keine Basisschicht',
      ],
      richtig: 0,
      erklaerung: 'Das Frottee-Gewebe von Woolpower hält viel Luft und damit Wärme. Höhere Gewichtsklassen sind für Kälte gemacht.',
    },
    {
      lektion: 'marken',
      frage: 'Warum ist die Herkunft Neuseeland ein guter Hinweis bei der Mulesing-Frage?',
      antworten: [
        'In Neuseeland ist Mulesing gesetzlich verboten',
        'In Neuseeland gibt es keine Schafe',
        'Neuseeländische Wolle ist immer synthetisch',
        'Die Herkunft spielt keine Rolle',
      ],
      richtig: 0,
      erklaerung: 'In Neuseeland ist Mulesing verboten, in Australien noch verbreitet. Sicherheit geben aber erst Zertifikate oder klare Herstellerangaben.',
    },
  ],
};
