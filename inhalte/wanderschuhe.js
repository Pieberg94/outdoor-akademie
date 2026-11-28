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
      minuten: 5,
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

- **Beide Füße messen.** Der größere Fuß bestimmt die Größe.
- **Mit Wandersocken anprobieren**, am besten mit denen, die der Kunde auf Tour trägt.
- **Tageszeit beachten:** Füße schwellen im Lauf des Tages und beim Gehen an. Am Nachmittag passt die Anprobe besser zur Tour.
- **Eigene Einlagen** gleich in den Schuh legen.

## Bei der Anprobe

1. Fest schnüren, aufstehen und ein paar Schritte gehen.
2. **Länge:** Vor den Zehen sollte etwa eine Daumenbreite Platz sein (rund 1 cm), damit die Zehen bergab nicht anstoßen.
3. **Ferse:** Sie soll beim Gehen kaum rutschen. Ein leichtes Anheben ist bei neuen, steifen Schuhen normal.
4. **Breite und Volumen:** Nichts darf seitlich drücken, der Fuß soll aber auch nicht schwimmen.
5. **Rampe testen:** Bergab gehen. Stoßen die Zehen vorne an, ist die Schnürung zu locker oder der Schuh zu kurz.

> Tipp: Jeder Hersteller baut auf eigenen Leisten. Passt ein Modell nicht, lieber eine andere Marke probieren, als die Größe immer weiter zu verändern.

## Die Schnürung zeigen

Viele Probleme lassen sich mit der Schnürung lösen. Ein Klemmhaken am Übergang zum Schaft teilt die Schnürung in zwei Zonen: unten bequemer, oben fester. So bleibt die Ferse hinten im Schuh.

> Merke: Neue Schuhe vor einer großen Tour einlaufen. Druckstellen bei der Anprobe verschwinden nicht von selbst.
`,
    },
    {
      id: 'material',
      titel: 'Material und Pflege',
      minuten: 4,
      text: `
## Leder oder Synthetik?

| | Leder | Synthetik / Textil |
|---|---|---|
| Vorteile | robust, langlebig, passt sich dem Fuß an | leicht, kurze Einlaufzeit, oft günstiger |
| Nachteile | schwerer, längere Einlaufzeit | auf Dauer weniger robust |
| Typisch für | Trekking, Bergtouren | Wandern, schnelle Touren |

## Mit oder ohne Membran?

Eine Membran hält den Fuß bei Regen und nassem Gras trocken. Dafür ist der Schuh im Sommer wärmer, und wenn Wasser von oben hineinläuft, trocknet er langsamer. Für trockene Sommertouren kann ein Schuh ohne Membran die angenehmere Wahl sein.

## Pflege erklären

- Nach der Tour Schmutz mit Wasser und Bürste entfernen.
- Bei Raumtemperatur trocknen, Einlegesohlen herausnehmen, Zeitungspapier hineinstopfen.
- **Nie an der Heizung oder in der prallen Sonne trocknen:** Leder wird spröde, Kleber kann sich lösen.
- Regelmäßig pflegen und imprägnieren, passend zum Material.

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
        'Mit dem Messen der Schuhgröße',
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
  ],
};
