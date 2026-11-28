// Modul: Insektenschutz-Kleidung (Craghoppers NosiLife)
// ENTWURF – fachlich noch zu prüfen.
// Herstellerangaben recherchiert am 2026-11-28 (Craghoppers und Händler):
// Seit 2024 nutzt NosiLife laut Händlern Öl aus Zitroneneukalyptus statt Permethrin.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'insektenschutz',
  titel: 'Insektenschutz mit Craghoppers',
  kurz: 'NosiLife-Kleidung, Wirkstoff, Pflege und Rundum-Schutz',
  symbol: '🦟',
  status: 'Entwurf',
  beschreibung:
    'Mücken, Zecken und andere Plagegeister: So erklärst du, wie Craghoppers NosiLife funktioniert, und berätst Kunden für Tropenreise, Skandinavien oder den Wald vor der Haustür.',

  lektionen: [
    {
      id: 'warum',
      titel: 'Warum Insektenschutz-Kleidung?',
      minuten: 4,
      text: `
Stiche sind nicht nur lästig. In vielen Reiseländern übertragen Mücken Krankheiten wie **Malaria** oder **Dengue**. Bei uns übertragen **Zecken** Krankheiten wie **FSME** und **Borreliose**. Und in Skandinavien können Mücken im Sommer eine echte Plage sein.

## Das Problem mit normaler Kleidung

Mücken können durch **dünne Stoffe** hindurchstechen. Ein leichtes Hemd allein schützt deshalb nur begrenzt. Insektenschutz-Kleidung hat einen Wirkstoff im Gewebe, der Insekten fernhält.

## Für wen ist das interessant?

- **Fernreisende** in tropische Länder, zum Beispiel auf Safari
- **Skandinavien-Urlauber** im Sommer
- **Wanderer** in Zeckengebieten
- Alle, die viel draußen sind, etwa im Wald oder am Wasser

> Praxis: Frag zuerst nach dem Reiseziel, der Reisezeit und der Unterkunft. Wer in den Tropen im Zelt schläft, braucht anderen Schutz als jemand im Hotel.
`,
    },
    {
      id: 'nosilife',
      titel: 'So funktioniert NosiLife',
      minuten: 5,
      text: `
**NosiLife** ist die Insektenschutz-Technologie von Craghoppers. Der Wirkstoff wird bei der Herstellung **in die Faser eingearbeitet**, statt nur aufgesprüht zu werden.

## Der Wirkstoff

- **Seit 2024** setzt NosiLife auf einen **pflanzlichen Wirkstoff** aus dem Öl des Zitroneneukalyptus (*Eucalyptus citriodora*).
- **Ältere** NosiLife-Modelle enthalten **Permethrin**, einen synthetischen Wirkstoff.
- Welcher Wirkstoff drin ist, steht auf dem **Etikett** bzw. in der Produktbeschreibung.

> Merke: Laut Craghoppers wirkt der Schutz so lange, wie das Kleidungsstück hält, wenn die Pflegehinweise beachtet werden. Er wäscht sich also nicht nach ein paar Wäschen heraus.

## Was NosiLife kann und was nicht

::: vergleich
### Das kann NosiLife
Schützt die Haut, die von der Kleidung bedeckt ist.
+ Wirkstoff fest im Gewebe
+ kein Einsprühen der Kleidung nötig
+ Schutz hält laut Hersteller lebenslang
### Das kann NosiLife nicht
Freie Haut wie Gesicht, Hals und Hände bleibt ungeschützt.
- kein Schutz für unbedeckte Haut
- ersetzt kein Moskitonetz in der Nacht
- ersetzt keine ärztliche Malariavorsorge
:::

> Achtung: Wer mit Kurzarm-Shirt und Shorts unterwegs ist, hat viel ungeschützte Haut. Für die Tropen lieber lange Ärmel und lange Hosen empfehlen.
`,
    },
    {
      id: 'eigenschaften',
      titel: 'Weitere Eigenschaften und Pflege',
      minuten: 4,
      text: `
## Mehr als Insektenschutz

- **UV-Schutz:** Viele NosiLife-Teile haben einen UV-Schutzfaktor (UPF) von **40+ oder 50+**, je nach Produkt. Den genauen Wert zeigt das Etikett.
- **Leicht und schnelltrocknend:** angenehm in warmen, feuchten Ländern.
- **Pflegeleicht:** Die Stoffe müssen in der Regel nicht gebügelt werden.

## Das Sortiment

Es gibt Hemden, Hosen (oft auch mit Zip-off-Beinen), T-Shirts und weitere Teile für Damen und Herren.

## Pflege

- **Höchstens 30 °C** waschen.
- Immer das **Pflegeetikett** beachten.
- **Mildes Waschmittel**, **kein Weichspüler**, kein Bleichmittel.
- Vor dem Waschen Taschen leeren und Reißverschlüsse schließen.

> Merke: Wer sich an die Pflegehinweise hält, behält laut Hersteller den Insektenschutz für die ganze Lebensdauer des Kleidungsstücks.
`,
    },
    {
      id: 'beratung',
      titel: 'Rundum geschützt: so berätst du',
      minuten: 4,
      text: `
Insektenschutz-Kleidung ist ein Baustein. Den besten Schutz gibt die **Kombination** mehrerer Maßnahmen.

## Gegen Mücken

1. **Kleidung:** lange Ärmel und lange Hosen mit Insektenschutz.
2. **Freie Haut:** mit einem Insektenschutzmittel einreiben, zum Beispiel mit den Wirkstoffen DEET oder Icaridin.
3. **Nachts:** unter einem Moskitonetz schlafen, vor allem in den Tropen.

> Achtung: Bei Reisen in Malariagebiete immer zusätzlich ärztlichen Rat einholen, zum Beispiel bei einer reisemedizinischen Beratung.

## Gegen Zecken

- **Lange Hose** tragen und die Hosenbeine in die Socken stecken.
- **Helle Kleidung** tragen, darauf sieht man Zecken schneller.
- Nach dem Aufenthalt im Wald oder hohen Gras den **Körper absuchen**.

> Praxis: Bei einer Tropenreise lohnt sich ein Gesamtpaket: ein NosiLife-Hemd und eine Hose, dazu ein Insektenschutzmittel für die freie Haut und ein Moskitonetz.
`,
    },
  ],

  quiz: [
    {
      lektion: 'warum',
      frage: 'Warum schützt ein normales dünnes Hemd nur begrenzt vor Mücken?',
      antworten: [
        'Mücken können durch dünne Stoffe hindurchstechen',
        'Weil Mücken Hemden anziehend finden',
        'Weil dünne Hemden die Haut wärmer machen',
        'Ein dünnes Hemd schützt vollständig',
      ],
      richtig: 0,
      erklaerung: 'Mücken stechen durch dünne Stoffe. Insektenschutz-Kleidung hält sie mit einem Wirkstoff im Gewebe fern.',
    },
    {
      lektion: 'warum',
      frage: 'Welche Krankheiten können Zecken in Deutschland übertragen?',
      antworten: ['FSME und Borreliose', 'Malaria und Dengue', 'Grippe und Schnupfen', 'Keine'],
      richtig: 0,
      erklaerung: 'Zecken übertragen bei uns FSME und Borreliose. Malaria und Dengue werden in anderen Ländern von Mücken übertragen.',
    },
    {
      lektion: 'warum',
      frage: 'Was fragst du einen Kunden zuerst, der Insektenschutz sucht?',
      antworten: [
        'Reiseziel, Reisezeit und Unterkunft',
        'Seine Lieblingsfarbe',
        'Ob er schon einmal gestochen wurde',
        'Nichts, alle brauchen dasselbe',
      ],
      richtig: 0,
      erklaerung: 'Wer in den Tropen im Zelt schläft, braucht mehr Schutz als jemand im Hotel in Europa.',
    },
    {
      lektion: 'nosilife',
      frage: 'Wie ist der Insektenschutz bei NosiLife ins Kleidungsstück gebracht?',
      antworten: [
        'Der Wirkstoff ist bei der Herstellung in die Faser eingearbeitet',
        'Er wird vor jeder Tour aufgesprüht',
        'Er steckt in einer kleinen Kapsel in der Tasche',
        'Er wird mit dem Waschmittel zugegeben',
      ],
      richtig: 0,
      erklaerung: 'Der Wirkstoff ist fest im Gewebe. Deshalb muss die Kleidung nicht eingesprüht werden.',
    },
    {
      lektion: 'nosilife',
      frage: 'Welcher Wirkstoff steckt seit 2024 in NosiLife?',
      antworten: [
        'Ein pflanzlicher Wirkstoff aus Zitroneneukalyptus-Öl',
        'Permethrin',
        'DEET',
        'Gar keiner, nur ein dichter Stoff',
      ],
      richtig: 0,
      erklaerung: 'Seit 2024 setzt NosiLife auf Öl aus Zitroneneukalyptus. Ältere Modelle enthalten Permethrin. Das Etikett zeigt, welcher Wirkstoff drin ist.',
    },
    {
      lektion: 'nosilife',
      situation: 'Ein Kunde hat ein älteres NosiLife-Hemd und fragt, welcher Wirkstoff darin steckt.',
      frage: 'Wo findet er die Antwort?',
      antworten: [
        'Auf dem Etikett bzw. in der Produktbeschreibung, ältere Modelle enthalten oft Permethrin',
        'Am Geruch',
        'An der Farbe des Hemdes',
        'Das lässt sich nicht herausfinden',
      ],
      richtig: 0,
      erklaerung: 'Ältere NosiLife-Modelle enthalten Permethrin, neuere den pflanzlichen Wirkstoff. Das Etikett gibt Auskunft.',
    },
    {
      lektion: 'nosilife',
      frage: 'Wie lange wirkt der NosiLife-Schutz laut Craghoppers?',
      antworten: [
        'So lange, wie das Kleidungsstück hält, wenn die Pflegehinweise beachtet werden',
        'Nur bis zur ersten Wäsche',
        'Genau ein Jahr',
        'Nur bei Temperaturen über 25 °C',
      ],
      richtig: 0,
      erklaerung: 'Laut Hersteller wäscht sich der Schutz nicht heraus, wenn man die Pflegehinweise einhält.',
    },
    {
      lektion: 'nosilife',
      frage: 'Schützt NosiLife auch Gesicht und Hände?',
      antworten: [
        'Nein, nur die Haut, die von der Kleidung bedeckt ist',
        'Ja, der Wirkstoff verteilt sich über den ganzen Körper',
        'Ja, aber nur bei Windstille',
        'Ja, wenn man die Ärmel hochkrempelt',
      ],
      richtig: 0,
      erklaerung: 'Freie Haut bleibt ungeschützt. Dafür braucht es zusätzlich ein Insektenschutzmittel.',
    },
    {
      lektion: 'nosilife',
      situation: 'Ein Kunde will für eine Safari in Kenia nur ein kurzärmeliges NosiLife-Shirt und Shorts kaufen.',
      frage: 'Was rätst du ihm?',
      antworten: [
        'Lieber lange Ärmel und lange Hosen, sonst bleibt viel Haut ungeschützt',
        'Perfekt, das reicht völlig',
        'Lieber gar keine Insektenschutz-Kleidung',
        'Ein Baumwollshirt, das ist dicker',
      ],
      richtig: 0,
      erklaerung: 'NosiLife schützt nur bedeckte Haut. In den Tropen sind lange Ärmel und Hosen deutlich sicherer.',
    },
    {
      lektion: 'eigenschaften',
      frage: 'Welchen UV-Schutz bieten viele NosiLife-Teile?',
      antworten: ['UPF 40+ oder 50+, je nach Produkt', 'Gar keinen', 'UPF 5', 'Nur mit Sonnencreme auf dem Stoff'],
      richtig: 0,
      erklaerung: 'Viele Teile haben UPF 40+ oder 50+. Den genauen Wert zeigt das Etikett.',
    },
    {
      lektion: 'eigenschaften',
      frage: 'Bei wie viel Grad sollte man NosiLife-Kleidung höchstens waschen?',
      antworten: ['30 °C', '60 °C', '90 °C', 'Egal, die Temperatur spielt keine Rolle'],
      richtig: 0,
      erklaerung: 'Höchstens 30 °C und immer das Pflegeetikett beachten, damit der Schutz erhalten bleibt.',
    },
    {
      lektion: 'eigenschaften',
      frage: 'Was sollte man beim Waschen von NosiLife-Kleidung vermeiden?',
      antworten: ['Weichspüler und Bleichmittel', 'Mildes Waschmittel', 'Geschlossene Reißverschlüsse', 'Leere Taschen'],
      richtig: 0,
      erklaerung: 'Mildes Waschmittel ist richtig. Weichspüler und Bleichmittel gehören nicht dazu.',
    },
    {
      lektion: 'eigenschaften',
      frage: 'Muss man NosiLife-Hemden bügeln?',
      antworten: [
        'In der Regel nicht, die Stoffe sind pflegeleicht',
        'Ja, heiß, damit der Wirkstoff aktiviert wird',
        'Ja, nach jeder Wäsche',
        'Nur mit Dampf',
      ],
      richtig: 0,
      erklaerung: 'NosiLife-Stoffe sind leicht, trocknen schnell und müssen meist nicht gebügelt werden.',
    },
    {
      lektion: 'beratung',
      situation: 'Ein Paar plant eine Rundreise in ein Malariagebiet und übernachtet teils in einfachen Unterkünften.',
      frage: 'Welche Kombination empfiehlst du?',
      antworten: [
        'Lange NosiLife-Kleidung, Insektenschutzmittel für freie Haut, Moskitonetz und ärztlichen Rat zur Malariavorsorge',
        'Nur ein NosiLife-Shirt, das reicht',
        'Nur ein Moskitonetz',
        'Nur Sonnencreme',
      ],
      richtig: 0,
      erklaerung: 'Den besten Schutz gibt die Kombination. In Malariagebieten gehört außerdem eine ärztliche Beratung dazu.',
    },
    {
      lektion: 'beratung',
      frage: 'Wie schützt man sich beim Wandern bei uns am besten vor Zecken?',
      antworten: [
        'Lange Hose in die Socken stecken, helle Kleidung tragen und danach den Körper absuchen',
        'Kurze Hose, damit man Zecken sofort spürt',
        'Möglichst dunkle Kleidung',
        'Nur durch hohes Gras gehen',
      ],
      richtig: 0,
      erklaerung: 'So kommen Zecken schwerer an die Haut, man sieht sie schneller, und angesaugte Zecken werden früh entdeckt.',
    },
    {
      lektion: 'beratung',
      frage: 'Womit schützt man freie Haut zusätzlich zur Insektenschutz-Kleidung?',
      antworten: [
        'Mit einem Insektenschutzmittel, zum Beispiel mit DEET oder Icaridin',
        'Mit Bodylotion',
        'Mit einem zweiten Hemd über dem Gesicht',
        'Gar nicht, freie Haut ist durch die Kleidung mitgeschützt',
      ],
      richtig: 0,
      erklaerung: 'Insektenschutz-Kleidung schützt nur bedeckte Haut. Für Gesicht, Hals und Hände braucht es ein Mittel zum Einreiben.',
    },
  ],
};
