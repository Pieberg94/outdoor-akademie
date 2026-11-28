// Modul: Rucksäcke beraten
// ENTWURF – 2026-11-28 nach Rückmeldung von Max überarbeitet.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'rucksaecke',
  titel: 'Rucksäcke beraten',
  kurz: 'Volumen, Rückenlänge, Anpassen und richtig packen',
  symbol: '🎒',
  status: 'Entwurf',
  beschreibung:
    'Ein Rucksack muss zur Tour und zum Rücken passen. So findest du das richtige Modell und stellst es gemeinsam mit dem Kunden richtig ein.',

  lektionen: [
    {
      id: 'volumen',
      titel: 'Einsatz und Volumen',
      minuten: 4,
      text: `
Wie beim Schuh beginnt die Beratung mit Fragen: Wie lange ist die Tour? Wird auf Hütten oder im Zelt übernachtet? Muss Essen für mehrere Tage mit? Oder soll der Rucksack vor allem auf Reisen mit?

## Faustwerte für das Volumen

| Einsatz | Volumen |
|---|---|
| Tagestour | 20 bis 30 l |
| Mehrtägige Hüttentour | 30 bis 45 l |
| Trekking mit Zelt und Selbstversorgung | 50 bis 70 l und mehr |
| Reisen und Backpacking | oft 50 bis 70 l |

Die Werte sind eine Orientierung. Wer kompakt packt, kommt mit weniger aus. Wer im Winter oder mit Kindern unterwegs ist, braucht mehr Platz.

> Merke: Bei Frauen empfehlen wir nicht mehr als 65 l, auch für Reisen und Backpacking. Größere Rucksäcke werden schnell zu schwer.

## Reisen und Backpacking

Viele Kunden wollen einen großen Rucksack auch zum Reisen. Gerade dann ist die Versuchung groß, „lieber etwas mehr Platz“ zu nehmen. Für Reisen praktisch sind eine große Frontöffnung, durch die man wie bei einem Koffer an alles kommt, und abdeckbare Träger und Hüftgurt für Flug und Gepäckband.

## Nicht zu groß wählen

Ein großer Rucksack verleitet dazu, ihn auch voll zu machen. Mehr Platz bedeutet meist mehr Gewicht.

> Tipp: Frag nach, was der Kunde mitnehmen will, und wie viel davon schon leicht und klein verpackbar ist. Oft ist ein leichterer Schlafsack sinnvoller als ein größerer Rucksack.

> Merke: Als Faustregel sollte der beladene Rucksack auf langen Touren möglichst nicht mehr als etwa 20 bis 25 % des Körpergewichts wiegen.
`,
    },
    {
      id: 'ruecken',
      titel: 'Rückenlänge, Beckenkamm und Tragesystem',
      minuten: 6,
      text: `
Nicht die Körpergröße entscheidet, sondern die **Rückenlänge**. Zwei gleich große Menschen können ganz unterschiedliche Rückenlängen haben.

## Rückenlänge einschätzen

Im Laden reicht meist ein geübtes Augenmaß: Rucksack beladen aufsetzen, Hüftgurt auf den Beckenkamm legen und schauen, wo die Schulterträger ansetzen und wie die Lastkontrollriemen verlaufen. Bist du unsicher, kannst du die Rückenlänge auch messen:

1. Der Kunde neigt den Kopf nach vorn. Der deutlich hervorstehende Halswirbel ist der **7. Halswirbel (C7)**.
2. Der Kunde legt die Hände auf die Hüften, Daumen nach hinten. Die Linie zwischen den Daumen liegt auf Höhe des **Beckenkamms**.
3. Der Abstand zwischen C7 und dieser Linie ist die Rückenlänge.

Viele Hersteller bieten Modelle in mehreren Rückenlängen oder mit verstellbarem Tragesystem an.

## Taille, Beckenkamm, Hüftgelenk: was ist was?

Viele Kunden meinen mit „Hüfte“ etwas anderes als wir. Mach deshalb klar, wo genau der Hüftgurt hingehört, am besten indem der Kunde selbst tastet.

::: vergleich
### Taille
Schmalste Stelle des Rumpfes, oberhalb des Beckens. Hier ist nur weiches Gewebe, kein Knochen.
- Hier rutscht der Hüftgurt nach unten.
### Beckenkamm *
Oberer Rand des Beckenknochens, seitlich direkt unter der Taille.
+ Genau hier sitzt der Hüftgurt.
Typisch: „Stemmen Sie die Hände in die Seiten. Der harte Knochenrand unter Ihren Händen ist der Beckenkamm.“
### Hüftgelenk
Deutlich tiefer, wo das Bein beginnt. Seitlich spürt man einen Knochenvorsprung. Viele denken bei „Hüfte“ an diese Stelle.
- Hier rutscht der Gurt und stört bei jedem Schritt.
:::

[bild: beckenkamm]

> Merke: Die Polster des Hüftgurts umschließen den Beckenkamm, etwa zur Hälfte darüber und zur Hälfte darunter. Der Knochen trägt die Last, nicht der Bauch.

## Netzrücken oder Kontaktrücken?

::: vergleich
### Netzrücken
Gespanntes Netz, der Rucksack hat Abstand zum Rücken.
+ sehr gute Belüftung
- Schwerpunkt weiter hinten
- weniger Platz im Hauptfach
Typisch: Tagestouren im Sommer
### Kontaktrücken
Gepolsterter Rücken, der direkt am Körper anliegt.
+ körpernah und stabil
+ gut für schwere Lasten
- wärmer am Rücken
Typisch: Trekking, Bergtouren, schweres Gepäck
:::

## Damen- und Herrenmodelle

Frauenmodelle haben meist kürzere Rückenlängen, schmalere und stärker geformte Schulterträger und einen anders geformten Hüftgurt. Entscheidend ist aber immer, was passt, nicht was auf dem Etikett steht.

> Achtung: Ein Rucksack mit falscher Rückenlänge lässt sich nicht richtig einstellen. Erst die Länge klären, dann die Riemen.
`,
    },
    {
      id: 'anpassen',
      titel: 'Den Rucksack richtig einstellen',
      minuten: 6,
      text: `
Die Reihenfolge ist wichtig. Am besten stellst du den Rucksack gemeinsam mit dem Kunden ein und erklärst dabei jeden Schritt.

[bild: rucksack-teile]

## Schritt für Schritt

1. **Beladen:** Den Rucksack mit etwa 8 bis 10 kg füllen. Nur mit Gewicht zeigt sich, wie das Tragesystem sitzt.
2. **Alles lockern:** Hüftgurt, Schulterträger, Lastkontrollriemen und Brustgurt öffnen oder lockern.
3. **Hüftgurt:** Die Polster umschließen den Beckenkamm. Gurt schließen und fest anziehen.
4. **Schulterträger:** Anziehen, bis sie ohne Lücke auf den Schultern aufliegen. Sie sollen nicht die Hauptlast tragen.
5. **Lastkontrollriemen:** Leicht anziehen. Sie holen die Last näher an den Körper. Wie sie verlaufen sollen, steht im nächsten Abschnitt.
6. **Brustgurt:** Einige Zentimeter unter dem Schlüsselbein schließen, nur so fest, dass die Träger nicht nach außen rutschen.

> Merke: Der größte Teil der Last gehört auf die Hüfte, nicht auf die Schultern. Häufig wird von etwa 70 bis 80 % gesprochen.

## Den Lastkontrollriemen beurteilen

[bild: lastkontrollriemen]

- **Große Trekkingrucksäcke:** Der Riemen läuft von der Schulter im Winkel von **30 bis 45 Grad nach hinten oben** zum Rucksack. Nur dann zieht er die Last richtig nah an den Körper.
- **Tagesrucksäcke:** Bei vielen Tagesrucksäcken ist der Riemen so gar nicht verbaut. Hier darf er auch **flach, mit kleinem Winkel nach hinten** verlaufen. Das ist in Ordnung und kein Grund für ein anderes Modell.
- **Nie nach unten:** Ein Riemen, der von der Schulter aus nach hinten unten zum Rucksack läuft (negativer Winkel), geht gar nicht.

> Achtung: Läuft der Lastkontrollriemen nach unten, ist die Rückenlänge des Rucksacks zu kurz für den Kunden oder der Hüftgurt sitzt zu tief. Rückenlänge verstellen, Hüftgurt prüfen oder ein längeres Modell wählen.

> Praxis: Lass den Kunden mit dem beladenen Rucksack ein paar Minuten durch den Laden gehen und auch die Treppe oder Rampe nutzen. Drückt etwas, sofort nachstellen.

## Typische Fehler

- **Hüftgurt zu locker oder an der Taille:** Die Last rutscht nach unten und zieht an den Schultern. Schulterschmerzen nach der Tour sind oft die Folge.
- **Hüftgurt auf dem Hüftgelenk:** Er rutscht und stört bei jedem Schritt.
- **Schulterträger zu fest:** Das Gewicht hängt auf den Schultern statt auf der Hüfte.
- **Lastkontrollriemen zu stark angezogen:** Die Träger drücken vorne auf die Schultern.
`,
    },
    {
      id: 'packen',
      titel: 'Richtig packen und pflegen',
      minuten: 4,
      text: `
Auch der beste Rucksack trägt sich schlecht, wenn er falsch gepackt ist.

## So wird gepackt

- **Unten:** Schlafsack und leichte, sperrige Sachen, die erst abends gebraucht werden.
- **Mitte, nah am Rücken:** schwere Sachen wie Essen, Kocher und Wasser, etwa auf Höhe der Schulterblätter. So liegt der Schwerpunkt nah am Körper und der Rucksack zieht nicht nach hinten.
- **Außen und oben:** leichte Kleidung und Dinge, die man unterwegs braucht.
- **Deckel- und Hüftgurttaschen:** Snacks, Karte, Sonnencreme, Telefon.
- **Griffbereit:** Regenjacke und Regenhülle.

> Tipp: In schwierigem Gelände schwere Sachen etwas tiefer packen. Das senkt den Schwerpunkt und gibt mehr Gleichgewicht.

## Pflege erklären

- Nach der Tour ausleeren, Krümel und Sand ausschütteln.
- Bei Bedarf von Hand mit lauwarmem Wasser und milder Seife reinigen. Nicht in die Waschmaschine, das kann Beschichtung und Tragesystem schaden.
- Im Schatten trocknen lassen, nicht in der Sonne oder an der Heizung.
- Reißverschlüsse sauber halten.

> Praxis: Packsäcke, Regenhülle oder eine Trinkblase sind sinnvolle Ergänzungen, wenn sie zur geplanten Tour passen.
`,
    },
    {
      id: 'regenschutz',
      titel: 'Warum Rucksäcke nicht wasserdicht sind',
      minuten: 4,
      text: `
Diese Frage kommt im Laden oft: „Warum ist mein Wanderrucksack nicht wasserdicht? Meine Jacke ist es doch auch.“ Mit einer guten Antwort wird aus der Enttäuschung schnell Verständnis.

## Die kurze Antwort für den Kunden

> Praxis: „Ein Wanderrucksack hat viele Nähte, Reißverschlüsse und Öffnungen. Alles komplett abzudichten würde ihn schwerer, steifer und teurer machen, und dicht wäre er trotzdem nur, solange alle Öffnungen geschlossen sind. Deshalb ist der Stoff wasserabweisend, und für richtigen Regen gibt es Regenhülle und Packsäcke. Das ist leichter und zuverlässiger.“

## Die Hintergründe

- **Nähte:** Jeder Stich ist ein kleines Loch. Ein Rucksack hat viel mehr Nähte als eine Jacke, dazu Riemen, Schlaufen und Taschen, die alle angenäht sind.
- **Reißverschlüsse und Öffnungen:** Deckel, Frontzugang, Seitentaschen und Bodenfach sind lauter Stellen, an denen Wasser eindringen kann.
- **Tragesystem:** Rückenpolster, Netz und Schulterträger werden bei Regen nass. Das lässt sich kaum vermeiden.
- **Gewicht und Komfort:** Verschweißte Nähte und dichte Rollverschlüsse machen einen Rucksack schwerer und steifer. Beim Tragen und Packen wäre das unbequemer.
- **Beschichteter Stoff:** Der Stoff hält leichten Regen eine Zeit lang ab. Die Beschichtung lässt mit den Jahren aber nach.

## Was du empfiehlst

::: vergleich
### Regenhülle
Wird über den Rucksack gezogen. Bei vielen Modellen steckt sie schon im Bodenfach.
+ in Sekunden übergezogen
+ der Stoff bleibt trocken, der Rucksack wird nicht schwerer
- Rücken und Träger bleiben ungeschützt
- kann bei starkem Wind flattern
Typisch: Schauer und Regen auf Tagestouren
### Packsäcke
Wasserdichte Beutel für Schlafsack, Kleidung und Elektronik im Inneren.
+ der Inhalt bleibt auch bei Dauerregen trocken
+ bringt Ordnung in den Rucksack
- etwas Zusatzgewicht
Typisch: mehrtägige Touren, Schlafsack und Elektronik
:::

> Tipp: Am sichersten ist beides zusammen: Regenhülle außen, Packsäcke innen. Den Schlafsack immer in einen wasserdichten Packsack packen.

## Gibt es wasserdichte Rucksäcke?

Ja, zum Beispiel mit Rollverschluss und verschweißten Nähten, etwa für Kanutouren oder Radreisen. Sie sind aber meist schlichter aufgebaut, mit weniger Fächern und einfacherem Tragesystem. Für Wanderungen und Trekking ist ein normaler Rucksack mit Regenhülle meist die bessere Wahl.
`,
    },
    {
      id: 'marken',
      titel: 'Unsere Marken',
      minuten: 3,
      text: `
Diese Marken führen wir. Jede davon können wir auf Kundenwunsch **unverbindlich in die Filiale bestellen**, auch wenn das passende Modell gerade nicht im Laden steht.

::: marken
### Wander- und Trekkingrucksäcke
- Gregory
- Osprey
- Tatonka
- Deuter
- Lowe Alpine
- Vaude
- Ortovox
- Tasmanian Tiger
### Alltags- und Stadtrucksäcke
- Patagonia
- Deuter
- Osprey
- Vaude
- Tatonka
- Aevor
- The North Face
- Tasmanian Tiger
- Gregory
- Cabaia
- Fjällräven
:::

## Nicht vorrätig? Unverbindlich bestellen

Passt ein Modell, das gerade nicht im Laden ist, bestellst du es für den Kunden unverbindlich in die Filiale. Der Kunde probiert es dann in Ruhe an und entscheidet erst vor Ort.
`,
    },
  ],

  quiz: [
    {
      lektion: 'ruecken',
      frage: 'Wie misst man die Rückenlänge, wenn man unsicher ist?',
      antworten: [
        'Vom 7. Halswirbel bis zur Höhe des Beckenkamms',
        'Vom Scheitel bis zur Hüfte',
        'Aus der Körpergröße geteilt durch drei',
        'Von der Schulter bis zum Steißbein',
      ],
      richtig: 0,
      erklaerung:
        'Entscheidend ist der Abstand vom deutlich hervorstehenden Halswirbel (C7) bis zur Linie auf Höhe des Beckenkamms. Die Körpergröße allein sagt wenig aus.',
    },
    {
      lektion: 'ruecken',
      frage: 'Wo sitzt der Hüftgurt richtig?',
      antworten: [
        'Die Polster umschließen den Beckenkamm, den harten Knochenrand seitlich unter der Taille',
        'An der Taille, der schmalsten Stelle des Bauches',
        'Auf dem Hüftgelenk, wo das Bein beginnt',
        'So hoch wie möglich, direkt unter den Rippen',
      ],
      richtig: 0,
      erklaerung:
        'Nur der Beckenkamm ist ein Knochen, der die Last tragen kann. An der Taille rutscht der Gurt nach unten, auf dem Hüftgelenk stört er beim Gehen.',
    },
    {
      lektion: 'volumen',
      situation: 'Ein Kunde plant eine dreitägige Hüttentour in den Alpen. Essen gibt es auf den Hütten.',
      frage: 'Welches Volumen passt am besten?',
      antworten: ['30 bis 45 l', '15 bis 20 l', '60 bis 70 l', '80 l und mehr'],
      richtig: 0,
      erklaerung:
        'Für Hüttentouren ohne Zelt und Kochausrüstung reichen meist 30 bis 45 l. Größere Rucksäcke verleiten dazu, zu viel mitzunehmen.',
    },
    {
      lektion: 'volumen',
      situation: 'Eine Kundin möchte für ein halbes Jahr Backpacking einen 80-Liter-Rucksack kaufen.',
      frage: 'Was empfiehlst du ihr?',
      antworten: [
        'Höchstens 65 l und bewusst leicht packen',
        '80 l, damit auf jeden Fall alles hineinpasst',
        'Für Reisen gilt keine Grenze, je größer, desto besser',
        'Einen Tagesrucksack mit 25 l',
      ],
      richtig: 0,
      erklaerung:
        'Bei Frauen empfehlen wir nicht mehr als 65 l, auch für Reisen. Größere Rucksäcke werden schnell zu schwer und verleiten zum Überpacken.',
    },
    {
      lektion: 'anpassen',
      frage: 'Mit welchem Riemen beginnst du beim Einstellen des Rucksacks?',
      antworten: ['Hüftgurt', 'Brustgurt', 'Lastkontrollriemen', 'Schulterträger'],
      richtig: 0,
      erklaerung:
        'Erst sitzt der Hüftgurt auf dem Beckenkamm, dann folgen Schulterträger, Lastkontrollriemen und zum Schluss der Brustgurt.',
    },
    {
      lektion: 'anpassen',
      situation:
        'Beim Einstellen eines großen Trekkingrucksacks siehst du, dass der Lastkontrollriemen von der Schulter aus nach hinten unten zum Rucksack läuft.',
      frage: 'Was bedeutet das?',
      antworten: [
        'Die Rückenlänge ist zu kurz oder der Hüftgurt sitzt zu tief',
        'Alles in Ordnung, so soll es sein',
        'Der Brustgurt sitzt zu hoch',
        'Der Rucksack ist zu voll gepackt',
      ],
      richtig: 0,
      erklaerung:
        'Ein Lastkontrollriemen darf nie nach unten laufen. Bei großen Rucksäcken sind 30 bis 45 Grad nach oben ideal. Also Rückenlänge verstellen, Hüftgurt prüfen oder ein längeres Modell wählen.',
    },
    {
      lektion: 'anpassen',
      situation: 'Beim Tagesrucksack einer Kundin läuft der Lastkontrollriemen fast waagerecht, mit kleinem Winkel nach hinten.',
      frage: 'Wie bewertest du das?',
      antworten: [
        'Das ist in Ordnung, bei vielen Tagesrucksäcken ist der Riemen so verbaut',
        'Falsch, sie braucht unbedingt ein anderes Modell',
        'Falsch, der Riemen muss immer genau 45 Grad haben',
        'Der Riemen sollte abgeschnitten werden',
      ],
      richtig: 0,
      erklaerung:
        'Den Winkel von 30 bis 45 Grad gibt es nur bei großen Trekkingrucksäcken. Bei Tagesrucksäcken darf der Riemen flach nach hinten laufen, nur nach unten darf er nie gehen.',
    },
    {
      lektion: 'anpassen',
      situation:
        'Eine Kundin war eine Woche mit ihrem Trekkingrucksack unterwegs und hatte danach starke Schulterschmerzen.',
      frage: 'Was prüfst du zuerst?',
      antworten: [
        'Ob der Hüftgurt fest genug auf dem Beckenkamm sitzt und ob die Rückenlänge passt',
        'Ob sie einen größeren Rucksack braucht',
        'Ob die Farbe des Rucksacks zu dunkel ist',
        'Nichts, Schulterschmerzen sind auf Trekkingtouren normal',
      ],
      richtig: 0,
      erklaerung:
        'Sitzt der Hüftgurt zu locker oder an der Taille, landet das Gewicht auf den Schultern. Auch eine falsche Rückenlänge verhindert, dass die Last auf der Hüfte liegt.',
    },
    {
      lektion: 'packen',
      frage: 'Wohin gehören schwere Sachen wie Essen und Wasser beim Packen?',
      antworten: [
        'In die Mitte, nah am Rücken, etwa auf Höhe der Schulterblätter',
        'Ganz nach unten',
        'In die Deckeltasche',
        'Außen an den Rucksack',
      ],
      richtig: 0,
      erklaerung:
        'Nah am Rücken und auf Schulterblatthöhe liegt der Schwerpunkt günstig. So zieht der Rucksack nicht nach hinten.',
    },
    {
      lektion: 'ruecken',
      situation: 'Ein Kunde macht vor allem Tagestouren im Sommer und klagt über einen nass geschwitzten Rücken.',
      frage: 'Welches Tragesystem bietest du ihm an?',
      antworten: ['Einen Netzrücken', 'Einen Kontaktrücken', 'Einen Rucksack ohne Hüftgurt', 'Einen größeren Rucksack'],
      richtig: 0,
      erklaerung:
        'Beim Netzrücken entsteht Abstand zwischen Rücken und Rucksack, die Luft kann zirkulieren. Für Tagestouren mit wenig Gewicht ist das ideal.',
    },
    {
      lektion: 'regenschutz',
      situation: 'Eine Kundin fragt: „Warum ist ein Wanderrucksack eigentlich nicht wasserdicht?“',
      frage: 'Welche Antwort ist am besten?',
      antworten: [
        'Viele Nähte, Reißverschlüsse und Öffnungen. Alles abzudichten würde ihn schwer, steif und teuer machen, deshalb gibt es Regenhülle und Packsäcke.',
        'Weil die Hersteller am Material sparen.',
        'Eigentlich sind alle Rucksäcke wasserdicht, nur dieses Modell nicht.',
        'Weil man mit einem Rucksack nicht im Regen wandern sollte.',
      ],
      richtig: 0,
      erklaerung:
        'Nähte, Reißverschlüsse und Öffnungen lassen sich bei einem Rucksack kaum vollständig abdichten. Regenhülle und Packsäcke sind leichter und zuverlässiger.',
    },
    {
      lektion: 'regenschutz',
      frage: 'Wie bleibt der Inhalt bei Dauerregen am zuverlässigsten trocken?',
      antworten: [
        'Regenhülle außen und Packsäcke innen',
        'Den Rucksack vorher imprägnieren, dann reicht das',
        'Nur mit einer Regenhülle',
        'Den Rucksack unter der Regenjacke tragen',
      ],
      richtig: 0,
      erklaerung:
        'Die Regenhülle hält den Großteil ab, Packsäcke schützen den Inhalt, falls doch Wasser eindringt. Den Schlafsack immer wasserdicht verpacken.',
    },
    {
      lektion: 'marken',
      situation: 'Ein Kunde möchte einen bestimmten Rucksack einer Marke, die wir führen. Das Modell ist aber gerade nicht im Laden.',
      frage: 'Was bietest du an?',
      antworten: [
        'Das Modell unverbindlich in die Filiale bestellen',
        'Ihm raten, es woanders online zu kaufen',
        'Ihm irgendein anderes Modell verkaufen, das gerade da ist',
        'Nichts, was nicht im Laden ist, können wir nicht anbieten',
      ],
      richtig: 0,
      erklaerung:
        'Alle Marken, die wir führen, können wir unverbindlich in die Filiale bestellen. Der Kunde probiert dann in Ruhe an und entscheidet vor Ort.',
    },
  ],
};
