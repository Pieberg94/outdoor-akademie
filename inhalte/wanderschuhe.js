// Modul: Wanderschuhe beraten
// ENTWURF – fachlich noch zu prüfen.
//
// So ist ein Modul aufgebaut:
//   lektionen: Liste mit id (eindeutig, ohne Leerzeichen), titel, minuten, text
//   quiz:      Liste mit frage, antworten, richtig (Nummer der richtigen Antwort,
//              gezählt ab 0), erklaerung und optional situation (Kundensituation)
// Die Antworten werden im Quiz automatisch gemischt.

export default {
  id: 'wanderschuhe',
  titel: 'Wanderschuhe beraten',
  kurz: 'Bedarf ermitteln, Kategorien, Passform und Pflege',
  symbol: '🥾',
  status: 'Entwurf',
  beschreibung:
    'Vom ersten Gespräch bis zur Pflege: So findest du mit der Kundin oder dem Kunden den passenden Wanderschuh.',

  lektionen: [
    {
      id: 'bedarf',
      titel: 'Den Bedarf ermitteln',
      minuten: 4,
      text: `
Ein guter Schuhverkauf beginnt nicht am Regal, sondern mit Fragen. Wer zuerst den Bedarf klärt, empfiehlt passender, spart Zeit beim Anprobieren und hat seltener Reklamationen.

## Die wichtigsten Fragen

- **Wofür?** Spaziergänge, Tageswanderungen, mehrtägiges Trekking oder alpine Touren?
- **Wo?** Mittelgebirge, Alpen, Skandinavien? Befestigte Wege oder Geröll?
- **Mit wie viel Gepäck?** Tagesrucksack oder 15 kg auf dem Rücken?
- **Wie oft und wie lange?** Zweimal im Jahr oder jedes Wochenende?
- **Welche Jahreszeit und welches Wetter?**
- **Was hat bisher (nicht) gepasst?** Druckstellen, blaue Zehennägel, rutschende Ferse?
- **Gibt es Besonderheiten?** Einlagen, Fußfehlstellungen, empfindliche Knöchel.

> Tipp: Stell offene Fragen („Was haben Sie vor?“) statt geschlossener („Wandern Sie viel?“). So erzählt die Kundin von selbst, was ihr wichtig ist.

## Zusammenfassen, dann zeigen

Fass das Gehörte kurz zusammen, bevor du Schuhe holst: „Sie gehen also im Sommer mehrere Tage durch die Alpen, mit Hüttenrucksack, und hatten bisher Probleme an der Ferse.“ Der Kunde fühlt sich verstanden, und du kannst gezielt zwei bis drei Modelle auswählen.

> Merke: Erst fragen, dann zusammenfassen, dann zeigen. Nicht mit dem eigenen Lieblingsmodell anfangen.
`,
    },
    {
      id: 'kategorien',
      titel: 'Schuhkategorien A bis D',
      minuten: 7,
      text: `
Viele Hersteller ordnen ihre Schuhe in Kategorien ein. Sie beschreiben, wie steif die Sohle ist und für welches Gelände der Schuh gedacht ist. Die Einteilung ist eine Orientierung, kein fester Standard: Jeder Hersteller legt sie etwas anders aus.

[bild: schuh-kategorien]

| Kategorie | Einsatz | Sohle |
|---|---|---|
| A | Freizeit, Spaziergänge, leichte Wanderungen auf guten Wegen | flexibel |
| A/B | Wanderungen auf Wegen, auch leicht unebenes Gelände | mittel |
| B | Trekking und Bergwandern, auch mit schwerem Gepäck | stabil, meist knöchelhoch |
| B/C | anspruchsvolle Bergtouren, leichte Hochtouren | sehr stabil, oft für Steigeisen mit Riemenbindung |
| C | alpine Touren, Gletscher | steif, für halbautomatische Steigeisen |
| D | Hochtouren, Expeditionen, Eis | sehr steif, für Automatik-Steigeisen |

> Merke: Kategorie D wird sehr selten gebraucht. Im Laden steht dafür meist nur ein einziges Modell. Für die allermeisten Kunden liegt die Antwort zwischen A und C.

## Steigeisen: welche Bindung passt zu welchem Schuh?

Ob und welche Steigeisen auf einen Schuh passen, hängt von den **Kanten** an der Sohle ab. Es gibt drei Bindungsarten:

[bild: steigeisen]

::: vergleich
### Riemenbindung
Kunststoffkörbchen vorn und hinten, mit Riemen festgezurrt.
+ passt auch auf Schuhe ohne Kanten
- sitzt weniger fest als die anderen Systeme
Typisch: Kategorie B/C
### Halbautomatisch
Vorn ein Körbchen mit Riemen, hinten ein Kipphebel, der in die Fersenkante greift.
+ fester Sitz, schnell angelegt
- braucht einen Schuh mit Fersenkante
Typisch: Kategorie C
### Automatisch
Vorn ein Drahtbügel über der Zehenkante, hinten ein Kipphebel an der Fersenkante.
+ sitzt am festesten
- nur für Schuhe mit Kanten vorn und hinten
Typisch: Kategorie D
:::

> Merke: Die Kanten entscheiden. Keine Kanten: Riemenbindung. Fersenkante: halbautomatisch. Kanten vorn und hinten: automatisch. Ein Schuh mit Kanten vorn und hinten verträgt auch die anderen beiden Bindungen.

> Praxis: Steigeisen am besten zusammen mit dem Schuh anprobieren und einstellen. Hat der Kunde schon Steigeisen, soll er sie zum Schuhkauf mitbringen.

## Die Sohle macht den Unterschied

Je höher die Kategorie, desto weniger lässt sich die Sohle biegen. Eine steife Sohle gibt auf Geröll, im steilen Gelände und mit Steigeisen Halt. Auf einfachen Wegen ist eine flexible Sohle angenehmer, weil der Fuß natürlich abrollen kann.

[bild: sohlen-biegung]

> Praxis: Lass den Kunden den Schuh an Ferse und Spitze nehmen und biegen. So spürt er selbst, wie unterschiedlich steif ein A- und ein C-Schuh sind.

## So nutzt du die Kategorien im Gespräch

- Je **mehr Gepäck** und je **unwegsamer das Gelände**, desto stabiler sollte die Sohle sein.
- Ein zu steifer Schuh ist auf einfachen Wegen unbequem. Mehr Kategorie ist also nicht automatisch besser.
- Bei Steigeisen immer klären, welches Modell der Kunde hat oder kaufen will.

> Achtung: Bei Klettersteig- und Hochtourenausrüstung im Zweifel eine erfahrene Kollegin oder einen erfahrenen Kollegen dazuholen.
`,
    },
    {
      id: 'passform',
      titel: 'Die Passform prüfen',
      minuten: 5,
      text: `
Der beste Schuh nützt nichts, wenn er nicht passt. Die Passform entscheidet über Blasen, Druckstellen und schwarze Zehennägel.

## Vor der Anprobe

- **Mit Wandersocken anprobieren**, am besten mit denen, die der Kunde auf Tour trägt.
- **Einlegesohle als Maß:** Nimm die Einlegesohle aus dem Schuh und lass den Kunden mit Socke daraufstellen. Vor den Zehen sollte etwa eine Daumenbreite frei sein, und der Fuß darf seitlich nicht über den Rand stehen.
- **Beide Seiten prüfen:** Der größere Fuß bestimmt die Größe.
- **Tageszeit beachten:** Füße schwellen im Lauf des Tages und beim Gehen an. Am Nachmittag passt die Anprobe besser zur Tour.
- **Eigene Einlagen** gleich in den Schuh legen.

[bild: einlegesohle]

## Bei der Anprobe

1. Fest schnüren, aufstehen und ein paar Schritte gehen.
2. **Länge:** Vor den Zehen sollte etwa eine Daumenbreite Platz sein (rund 1 cm), damit die Zehen bergab nicht anstoßen.
3. **Ferse:** Sie soll beim Gehen kaum rutschen. Ein leichtes Anheben ist bei neuen, steifen Schuhen normal.
4. **Breite und Volumen:** Nichts darf seitlich drücken, der Fuß soll aber auch nicht schwimmen.
5. **Rampe testen:** Bergab gehen. Stoßen die Zehen vorne an, ist die Schnürung zu locker oder der Schuh zu kurz.

> Tipp: Jeder Hersteller baut auf eigenen Leisten. Passt ein Modell nicht, lieber eine andere Marke probieren, als die Größe immer weiter zu verändern. Welche Marken eher breit oder schmal ausfallen, steht in der nächsten Lektion.

## Die Schnürung zeigen

Viele Probleme lassen sich mit der Schnürung lösen. Ein Klemmhaken am Übergang zum Schaft teilt die Schnürung in zwei Zonen: unten bequemer, oben fester. So bleibt die Ferse hinten im Schuh.

> Merke: Neue Schuhe vor einer großen Tour einlaufen. Druckstellen bei der Anprobe verschwinden nicht von selbst.
`,
    },
    {
      id: 'marken-passform',
      titel: 'Marken, Passform und Hallux valgus',
      minuten: 5,
      text: `
Jeder Hersteller baut seine Schuhe über eigene **Leisten**. Der Leisten ist die Form, über die ein Schuh gefertigt wird. Er bestimmt, ob ein Schuh eher breit oder schmal ausfällt. Wer die Marken grob einordnen kann, findet schneller den passenden Schuh und muss weniger Paare holen.

[bild: leisten-breite]

## So nutzt du das im Gespräch

- **Breiter Fuß** oder seitlicher Druck im Vorfuß: eher mit **Meindl** anfangen.
- **Schmaler Fuß** oder der Fuß „schwimmt“ im Schuh: eher **La Sportiva**, **Lowa**, **Scarpa** oder **Hanwag** probieren.
- **Etwas mehr Breite gesucht:** **Hanwag Wide** ist breiter als die normalen Hanwag-Modelle, aber nicht so breit wie Meindl Comfort Fit.
- **Sehr breiter Fuß:** Einige Hersteller haben extra breite Schnitte, zum Beispiel **Meindl Comfort Fit**.

> Praxis: Mag ein Kunde Hanwag, braucht aber etwas mehr Platz, ist Hanwag Wide eine gute Zwischenlösung. Ist auch das zu eng, weiter zu Meindl oder Meindl Comfort Fit.

> Tipp: Die Einlegesohle zeigt dir schnell, wohin es geht: Steht der Fuß seitlich über den Rand, brauchst du einen breiteren Leisten.

> Merke: Das ist eine grobe Einordnung. Auch innerhalb einer Marke fallen Modelle unterschiedlich aus. Entscheidend ist immer die Anprobe.

## Hallux valgus

Beim **Hallux valgus** steht die große Zehe schräg in Richtung der anderen Zehen. Dadurch tritt das **Großzehengrundgelenk seitlich als Ballen hervor** (englisch „bunion“). In normalen Schuhen drückt es genau dort, oft schon nach kurzer Zeit.

[bild: leisten-hallux]

- **Hanwag Bunion:** Hanwag hat einen eigenen **Bunion-Leisten**. Er ist **nur an der Großzehenseite breiter** geschnitten, nicht im ganzen Vorfuß. Es gibt ihn in vielen Kategorien, vom Halbschuh bis zum Trekkingstiefel, für Damen und Herren. Zu erkennen an „Bunion“ im Modellnamen, zum Beispiel bei Tatra, Alta, Klarsby oder Banks.
- **Meindl Comfort Fit:** Der Schnitt ist **rundum breiter**. Für Kunden mit Hallux geht Comfort Fit erfahrungsgemäß immer gut, vor allem wenn der Fuß insgesamt eher breit ist.

> Praxis: Hat der Kunde einen Hallux, aber sonst einen normalen oder eher schmalen Fuß, ist Hanwag Bunion oft die bessere Wahl. Ein rundum breiter Schuh wäre dann an Ferse und Mittelfuß zu weit. Ist der ganze Fuß breit, passt Meindl Comfort Fit.

> Achtung: Bei starken Schmerzen oder einer ausgeprägten Fehlstellung gehört der Fuß zum Orthopäden. Eigene Einlagen immer zur Anprobe mitbringen lassen.
`,
    },
    {
      id: 'material',
      titel: 'Material und Pflege',
      minuten: 5,
      text: `
## Leder oder Synthetik?

| | Leder | Synthetik / Textil |
|---|---|---|
| Vorteile | robust, langlebig, passt sich dem Fuß an | leicht, kurze Einlaufzeit, oft günstiger |
| Nachteile | schwerer, längere Einlaufzeit | auf Dauer weniger robust |
| Typisch für | Trekking, Bergtouren | Wandern, schnelle Touren |

## Mit oder ohne Membran?

Eine Membran hält den Fuß bei Regen und nassem Gras trocken. Dafür ist der Schuh im Sommer wärmer, und wenn Wasser von oben hineinläuft, trocknet er langsamer. Für trockene Sommertouren kann ein Schuh ohne Membran die angenehmere Wahl sein.

## Lederschuhe richtig pflegen

1. **Säubern:** Schmutz mit Wasser und Bürste entfernen.
2. **Wachsen:** Schuhwachs auf das gesäuberte Leder auftragen.
3. **Einwirken lassen.**
4. **Polieren:** Den Rest mit einem Tuch abpolieren.
5. **Imprägnieren (optional):** Erst danach, wenn gewünscht.

> Merke: Imprägnieren allein bringt bei Lederschuhen nichts. Alle Lederschuhe bekommen Schuhwachs. Das Wachs hält das Leder geschmeidig und sorgt dafür, dass der Schuh länger hält.

> Achtung: Bei Schuhen mit Membran wie Gore-Tex **kein Schuhfett** verwenden. Fett verstopft die Poren der Membran.

## Nasse Schuhe trocknen

- Bei Raumtemperatur trocknen, Einlegesohlen herausnehmen, Zeitungspapier hineinstopfen.
- **Nie an der Heizung oder in der prallen Sonne trocknen:** Leder wird spröde, Kleber kann sich lösen.

> Praxis: Pflegemittel, Socken oder Einlegesohlen sind sinnvolle Ergänzungen, wenn sie ein Problem des Kunden lösen. Erkläre den Nutzen, statt einfach mehr zu verkaufen.
`,
    },
  ],

  quiz: [
    {
      lektion: 'bedarf',
      frage: 'Womit beginnst du ein Beratungsgespräch zu Wanderschuhen am besten?',
      antworten: [
        'Mit Fragen zum geplanten Einsatz',
        'Mit dem aktuell meistverkauften Modell',
        'Mit der Frage nach dem Budget',
        'Mit dem Bestimmen der Schuhgröße',
      ],
      richtig: 0,
      erklaerung:
        'Wer zuerst den Einsatz klärt, kann gezielt zwei bis drei passende Modelle auswählen. Budget und Größe kommen danach.',
    },
    {
      situation:
        'Eine Kundin plant eine sechstägige Alpenüberquerung, übernachtet auf Hütten und trägt etwa 9 kg Gepäck. Steigeisen braucht sie nicht.',
      lektion: 'kategorien',
      frage: 'Welche Schuhkategorie passt am besten?',
      antworten: ['Kategorie B', 'Kategorie A', 'Kategorie C', 'Kategorie D'],
      richtig: 0,
      erklaerung:
        'Mehrtägiges Bergwandern mit Gepäck ist das typische Einsatzgebiet von Kategorie B. A bietet zu wenig Halt, C und D wären unnötig steif.',
    },
    {
      lektion: 'kategorien',
      situation:
        'Eine Kundin sucht einen Schuh für Spaziergänge und leichte Wanderungen auf gut ausgebauten Wegen, zum Beispiel im Teutoburger Wald.',
      frage: 'Welche Kategorie passt?',
      antworten: ['Kategorie A', 'Kategorie B', 'Kategorie C', 'Kategorie D'],
      richtig: 0,
      erklaerung:
        'Für Freizeit, Spaziergänge und leichte Wanderungen auf guten Wegen reicht Kategorie A mit flexibler Sohle. Steifere Schuhe wären hier unbequem.',
    },
    {
      lektion: 'kategorien',
      situation:
        'Ein Kunde macht Tagestouren auf Wanderwegen, teils auch über Wurzeln und leicht unebenes Gelände, mit leichtem Tagesrucksack.',
      frage: 'Welche Kategorie passt am besten?',
      antworten: ['Kategorie A/B', 'Kategorie A', 'Kategorie C', 'Kategorie D'],
      richtig: 0,
      erklaerung:
        'A/B ist für Wanderungen auf Wegen gedacht, die auch mal leicht uneben sind. Die Sohle ist etwas stabiler als bei A, aber noch nicht steif.',
    },
    {
      lektion: 'kategorien',
      situation:
        'Eine Kundin plant anspruchsvolle Bergtouren mit Blockgelände und will gelegentlich Steigeisen mit Riemenbindung nutzen.',
      frage: 'Welche Kategorie passt?',
      antworten: ['Kategorie B/C', 'Kategorie A/B', 'Kategorie A', 'Kategorie D'],
      richtig: 0,
      erklaerung:
        'B/C ist für anspruchsvolle Bergtouren und leichte Hochtouren gedacht. Die sehr stabile Sohle passt oft zu Steigeisen mit Riemenbindung.',
    },
    {
      lektion: 'kategorien',
      situation: 'Ein Paar plant mit Bergführer eine Gletschertour und leiht sich halbautomatische Steigeisen.',
      frage: 'Welche Kategorie brauchen die beiden mindestens?',
      antworten: ['Kategorie C', 'Kategorie A/B', 'Kategorie B', 'Kategorie A'],
      richtig: 0,
      erklaerung:
        'Für Gletscher und halbautomatische Steigeisen braucht es Kategorie C mit steifer Sohle und Fersenkante.',
    },
    {
      lektion: 'kategorien',
      situation:
        'Ein Kunde plant eine Expedition auf einen vergletscherten Sechstausender und will Automatik-Steigeisen nutzen.',
      frage: 'Welche Kategorie braucht er?',
      antworten: ['Kategorie D', 'Kategorie B/C', 'Kategorie B', 'Kategorie A/B'],
      richtig: 0,
      erklaerung:
        'Hochtouren, Expeditionen und Automatik-Steigeisen sind der Bereich von Kategorie D, mit sehr steifer Sohle und Kanten vorn und hinten. So ein Wunsch ist sehr selten.',
    },
    {
      situation:
        'Ein Kunde will für normale Bergwanderungen in den Alpen „sicherheitshalber“ gleich einen Schuh der Kategorie D, damit er für alles gerüstet ist.',
      lektion: 'kategorien',
      frage: 'Was rätst du ihm?',
      antworten: [
        'Abraten: D ist sehr steif und für Hochtouren gedacht, für Bergwandern passt eher B',
        'Gute Idee, mehr Kategorie ist immer besser',
        'Kategorie A, weil sie am leichtesten ist',
        'Einen D-Schuh, aber eine Nummer größer',
      ],
      richtig: 0,
      erklaerung:
        'Mehr Kategorie ist nicht automatisch besser. Ein sehr steifer Schuh ist auf normalen Wegen unbequem. Kategorie D wird nur selten gebraucht.',
    },
    {
      lektion: 'kategorien',
      frage: 'Warum ist ein Schuh der Kategorie C auf einfachen Wanderwegen nicht die beste Wahl?',
      antworten: [
        'Die steife Sohle ist auf einfachen Wegen unbequem, der Fuß kann schlecht abrollen',
        'C-Schuhe sind grundsätzlich nicht wasserdicht',
        'C-Schuhe dürfen nur mit Steigeisen getragen werden',
        'C-Schuhe sind zu leicht für Wanderwege',
      ],
      richtig: 0,
      erklaerung:
        'Je höher die Kategorie, desto steifer die Sohle. Auf einfachen Wegen ist eine flexible Sohle angenehmer, weil der Fuß natürlich abrollen kann.',
    },
    {
      lektion: 'kategorien',
      frage: 'Was unterscheidet halbautomatische von automatischen Steigeisen?',
      antworten: [
        'Vorn: halbautomatisch hat ein Körbchen mit Riemen, automatisch einen Drahtbügel. Hinten haben beide einen Kipphebel.',
        'Halbautomatische Steigeisen haben nur vorn Zacken',
        'Automatische Steigeisen schnallen sich von selbst an',
        'Es gibt keinen Unterschied, nur den Namen',
      ],
      richtig: 0,
      erklaerung:
        'Beide greifen hinten mit einem Kipphebel in die Fersenkante. Der Unterschied ist vorn: Körbchen mit Riemen (halbautomatisch) oder Drahtbügel über der Zehenkante (automatisch).',
    },
    {
      lektion: 'kategorien',
      situation:
        'Ein Kunde hat einen Bergschuh mit Fersenkante, aber ohne Kante vorn. Er möchte passende Steigeisen.',
      frage: 'Welche Steigeisen empfiehlst du?',
      antworten: [
        'Halbautomatische Steigeisen',
        'Automatische Steigeisen',
        'Gar keine, ohne Zehenkante gehen keine Steigeisen',
        'Steigeisen mit Drahtbügel vorn',
      ],
      richtig: 0,
      erklaerung:
        'Für automatische Steigeisen braucht der Schuh auch vorn eine Kante. Mit Fersenkante passen halbautomatische Steigeisen, deren Kipphebel hinten in die Kante greift.',
    },
    {
      lektion: 'kategorien',
      situation: 'Eine Kundin hat einen Schuh der Kategorie B/C ohne Kanten und will für eine kurze Firnpassage Steigeisen.',
      frage: 'Welche Bindung kommt infrage?',
      antworten: ['Riemenbindung', 'Halbautomatisch', 'Automatisch', 'Keine, B/C-Schuhe vertragen nie Steigeisen'],
      richtig: 0,
      erklaerung:
        'Ohne Kanten hält nur eine Riemenbindung mit Körbchen vorn und hinten. Halbautomatische und automatische Steigeisen brauchen Kanten.',
    },
    {
      lektion: 'passform',
      frage: 'Wie viel Platz sollte vor den Zehen sein?',
      antworten: [
        'Etwa eine Daumenbreite (rund 1 cm)',
        'Gar keiner, der Schuh soll eng sitzen',
        'Etwa 3 cm',
        'Immer genau eine halbe Schuhgröße',
      ],
      richtig: 0,
      erklaerung: 'Bergab rutscht der Fuß nach vorn. Mit etwa einer Daumenbreite stoßen die Zehen nicht an.',
    },
    {
      lektion: 'passform',
      frage: 'Wie prüfst du im Laden schnell, ob Länge und Breite ungefähr passen?',
      antworten: [
        'Einlegesohle herausnehmen und den Kunden mit Socke daraufstellen',
        'Nach der Größe des letzten Schuhs gehen',
        'Den Kunden die Größe schätzen lassen',
        'Nur im Sitzen anprobieren und fragen, ob es drückt',
      ],
      richtig: 0,
      erklaerung:
        'Auf der Einlegesohle siehst du sofort, ob vorn eine Daumenbreite frei ist und ob der Fuß seitlich übersteht.',
    },
    {
      lektion: 'marken-passform',
      situation: 'Ein Kunde hat einen breiten Vorfuß und spürt in vielen Schuhen seitlichen Druck.',
      frage: 'Womit fängst du an?',
      antworten: [
        'Mit Meindl, bei sehr breitem Fuß auch mit Comfort Fit',
        'Mit La Sportiva',
        'Mit einem Schuh eine Nummer kleiner',
        'Mit fester Schnürung im Vorfuß',
      ],
      richtig: 0,
      erklaerung:
        'Meindl fällt grob eher breit aus und hat mit Comfort Fit zusätzlich extra breite Schnitte. La Sportiva ist eher schmal.',
    },
    {
      lektion: 'marken-passform',
      frage: 'Welche Marke fällt grob eher schmal aus?',
      antworten: ['La Sportiva', 'Meindl', 'Meindl Comfort Fit', 'Alle Marken fallen gleich aus'],
      richtig: 0,
      erklaerung:
        'La Sportiva ist eher schmal, Lowa, Scarpa und Hanwag liegen bei mittel bis schmal, Meindl ist eher breit.',
    },
    {
      lektion: 'marken-passform',
      situation:
        'Ein Kunde mag Hanwag, die normalen Modelle sind ihm aber etwas zu eng. Meindl Comfort Fit ist ihm schon zu weit.',
      frage: 'Was probierst du als Nächstes?',
      antworten: [
        'Hanwag Wide',
        'La Sportiva',
        'Den normalen Hanwag eine Nummer größer',
        'Einen Schuh der Kategorie D',
      ],
      richtig: 0,
      erklaerung:
        'Hanwag Wide ist breiter als die normalen Hanwag-Modelle, aber nicht so breit wie Meindl Comfort Fit. Eine größere Nummer macht den Schuh vor allem länger, nicht breiter.',
    },
    {
      lektion: 'marken-passform',
      frage: 'Was ist ein Hallux valgus?',
      antworten: [
        'Die große Zehe steht schräg zu den anderen Zehen, das Großzehengrundgelenk tritt seitlich als Ballen hervor',
        'Eine Entzündung der Ferse',
        'Ein besonders hoher Spann',
        'Ein Plattfuß',
      ],
      richtig: 0,
      erklaerung: 'Beim Hallux valgus drückt der seitlich hervorstehende Ballen in normalen Schuhen. Englisch heißt der Ballen „bunion“.',
    },
    {
      lektion: 'marken-passform',
      frage: 'Was ist das Besondere am Bunion-Leisten von Hanwag?',
      antworten: [
        'Er ist nur an der Großzehenseite breiter, nicht im ganzen Vorfuß',
        'Er ist rundum zwei Nummern größer',
        'Er hat keine Sohle',
        'Er ist besonders schmal an den Zehen',
      ],
      richtig: 0,
      erklaerung: 'Der Bunion-Leisten schafft gezielt Platz für den Ballen am Großzehengrundgelenk. Der übrige Schuh bleibt normal geschnitten.',
    },
    {
      lektion: 'marken-passform',
      situation: 'Eine Kundin hat einen Hallux valgus, ihr Fuß ist sonst aber eher schmal. In normalen Schuhen drückt es am Ballen.',
      frage: 'Was probierst du zuerst?',
      antworten: [
        'Ein Hanwag-Modell mit Bunion-Leisten',
        'Einen rundum sehr breiten Schuh, auch wenn die Ferse rutscht',
        'Einen normalen Schuh zwei Nummern größer',
        'Einen besonders steifen Schuh der Kategorie D',
      ],
      richtig: 0,
      erklaerung: 'Der Bunion-Leisten gibt nur am Ballen mehr Platz. Ein rundum breiter Schuh wäre bei einem schmalen Fuß an Ferse und Mittelfuß zu weit.',
    },
    {
      lektion: 'marken-passform',
      situation: 'Ein Kunde hat einen Hallux valgus und insgesamt einen breiten Fuß.',
      frage: 'Welcher Schuh passt erfahrungsgemäß gut?',
      antworten: ['Meindl Comfort Fit', 'La Sportiva', 'Ein schmaler Kletterschuh', 'Ein Schuh eine Nummer kleiner'],
      richtig: 0,
      erklaerung: 'Meindl Comfort Fit ist rundum breiter geschnitten und geht für Kunden mit Hallux erfahrungsgemäß immer gut, besonders bei breiten Füßen.',
    },
    {
      lektion: 'marken-passform',
      situation: 'Ein Kunde hat starke Schmerzen am Großzehenballen und eine ausgeprägte Fehlstellung.',
      frage: 'Was rätst du ihm zusätzlich zur Schuhberatung?',
      antworten: [
        'Den Fuß orthopädisch abklären lassen und eigene Einlagen zur Anprobe mitbringen',
        'Die Schmerzen ignorieren, das läuft sich ein',
        'Möglichst enge Schuhe kaufen, damit der Fuß gerade wird',
        'Nur noch barfuß wandern',
      ],
      richtig: 0,
      erklaerung: 'Bei starken Beschwerden gehört der Fuß zum Orthopäden. Eigene Einlagen gehören bei der Anprobe immer in den Schuh.',
    },
    {
      lektion: 'passform',
      frage: 'Warum ist eine Anprobe am Nachmittag sinnvoll?',
      antworten: [
        'Die Füße schwellen im Lauf des Tages an, ähnlich wie auf Tour',
        'Das Leder ist nachmittags weicher',
        'Nachmittags ist der Laden leerer',
        'Es spielt keine Rolle',
      ],
      richtig: 0,
      erklaerung: 'Auf Tour schwellen die Füße an. Wer mit leicht geschwollenen Füßen anprobiert, wählt die passendere Größe.',
    },
    {
      situation: 'Ein Kunde geht auf der Rampe bergab und sagt, dass er vorne anstößt.',
      lektion: 'passform',
      frage: 'Was prüfst du zuerst?',
      antworten: [
        'Ob die Schnürung fest genug ist, danach die Länge',
        'Nichts, das gibt sich beim Einlaufen',
        'Ob er eine Nummer kleiner braucht',
        'Ob er auf der Rampe schneller gehen kann',
      ],
      richtig: 0,
      erklaerung:
        'Oft rutscht der Fuß nur, weil die Schnürung zu locker ist. Hilft festeres Schnüren nicht, ist der Schuh zu kurz oder der Leisten passt nicht.',
    },
    {
      situation:
        'Ein Kunde wandert im Sommer fast nur bei gutem Wetter und klagt über heiße, verschwitzte Füße in seinen alten Schuhen.',
      lektion: 'material',
      frage: 'Was bietest du ihm sinnvollerweise an?',
      antworten: [
        'Auch Modelle ohne Membran zeigen',
        'Nur Lederschuhe mit Membran',
        'Schwerere Schuhe der Kategorie C',
        'Dickere Wintersocken',
      ],
      richtig: 0,
      erklaerung:
        'Ohne Membran ist ein Schuh luftiger und trocknet schneller. Bei trockenem Sommerwetter ist das oft die angenehmere Wahl.',
    },
    {
      lektion: 'material',
      frage: 'Wie sollten nasse Lederschuhe getrocknet werden?',
      antworten: [
        'Bei Raumtemperatur, mit Zeitungspapier und ohne Einlegesohle',
        'Direkt auf der Heizung',
        'In der prallen Sonne',
        'Im Backofen bei niedriger Temperatur',
      ],
      richtig: 0,
      erklaerung: 'Hitze macht Leder spröde und kann den Kleber zwischen Sohle und Schaft lösen.',
    },
    {
      lektion: 'material',
      frage: 'Was ist bei Lederschuhen nach dem Säubern der wichtigste Pflegeschritt?',
      antworten: [
        'Schuhwachs auftragen, einwirken lassen und den Rest mit einem Tuch abpolieren',
        'Nur imprägnieren, das reicht',
        'Gar nichts, Leder pflegt sich selbst',
        'Die Schuhe auf der Heizung trocknen',
      ],
      richtig: 0,
      erklaerung:
        'Imprägnieren allein bringt bei Leder nichts. Das Wachs hält das Leder geschmeidig und den Schuh länger haltbar. Imprägnieren ist danach optional.',
    },
    {
      lektion: 'material',
      situation: 'Ein Kunde möchte seine Lederschuhe mit Gore-Tex-Membran mit Schuhfett einreiben.',
      frage: 'Was rätst du ihm?',
      antworten: [
        'Kein Fett verwenden, es verstopft die Poren der Membran. Besser Schuhwachs.',
        'Gute Idee, je mehr Fett, desto dichter der Schuh',
        'Fett nur innen auftragen',
        'Fett und danach nichts mehr, Wachs ist überflüssig',
      ],
      richtig: 0,
      erklaerung:
        'Bei Membranschuhen verstopft Fett die Poren der Membran. Lederschuhe werden mit Schuhwachs gepflegt.',
    },
  ],
};
