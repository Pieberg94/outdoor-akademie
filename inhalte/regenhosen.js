// Modul: Regenhosen beraten
// ENTWURF – fachlich noch zu prüfen.
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'regenhosen',
  titel: 'Regenhosen beraten',
  kurz: 'Hosentypen, Technik, Reißverschlüsse und Passform',
  symbol: '👖',
  status: 'Entwurf',
  beschreibung:
    'Die Regenhose wird oft vergessen, bis es schüttet. So erklärst du, welche Hose zu Wanderung, Radtour oder Bergtour passt und worauf es bei der Anprobe ankommt.',

  lektionen: [
    {
      id: 'typen',
      titel: 'Wann und welche Regenhose?',
      minuten: 4,
      text: `
## Wann eine Regenhose hilft

- Bei **Dauerregen**: Ohne Regenhose ist die Wanderhose nach kurzer Zeit nass, und nasse Kleidung kühlt aus.
- Im **nassen Gras** und Gebüsch, auch wenn es gar nicht regnet.
- Bei **Wind und Kälte** als zusätzliche Schutzschicht.
- **Auf dem Rad:** Spritzwasser von unten und Regen von vorn treffen vor allem die Beine.

> Tipp: Eine leichte Regenhose gehört als Reserve in jeden Tourenrucksack, so wie die Regenjacke.

## Die Hosentypen

::: vergleich
### Leichte Überziehhose
Dünne Regenhose zum schnellen Überziehen.
+ sehr leicht und klein verpackbar
+ günstig
- weniger robust
Typisch: Wandern, Reserve im Rucksack
### Hardshell-Hose
Robuste, wasserdichte Hose mit Membran.
+ sehr robust, oft verstärkte Stellen
+ gut belüftbar, viele Details
- schwerer und teurer
Typisch: Bergtouren, Skitouren, Dauereinsatz
### Rad-Regenhose
Auf das Radfahren zugeschnitten.
+ Schnitt für die Sitzposition, schmale Beine
+ oft mit Reflektoren
- zum Wandern weniger geeignet
Typisch: Pendeln, Radreisen
:::

> Achtung: Eine **Softshell-Hose** ist meist nur wasserabweisend, nicht wasserdicht. Für Dauerregen ist sie keine Regenhose.
`,
    },
    {
      id: 'technik',
      titel: 'Wasserdicht und atmungsaktiv',
      minuten: 4,
      text: `
Bei Regenhosen gilt dieselbe Technik wie bei Regenjacken: Wassersäule, Membran, Lagenaufbau und getapte Nähte.

## Warum die Wassersäule bei Hosen wichtig ist

Beim **Knien und Sitzen** drückt viel Gewicht auf den Stoff, zum Beispiel beim Rasten auf einem nassen Stein. Dabei drückt Wasser leichter durch als bei Regen von oben. Eine hohe Wassersäule schafft hier Reserve.

## Lagenaufbau

- **2,5-Lagen:** leicht und klein verpackbar, gut als Überziehhose, aber weniger robust.
- **3-Lagen:** robust und langlebig, ideal für Hardshell-Hosen im Dauereinsatz.

## Getapte Nähte

Jede Naht hat Stichlöcher. Bei einer wasserdichten Regenhose sind die Nähte innen mit Band abgedichtet.

> Merke: Auch die beste Regenhose ist von innen nicht ganz trocken, wenn man sich anstrengt. Schweiß kann nur nach außen, wenn die Hose atmungsaktiv ist und belüftet wird.
`,
    },
    {
      id: 'details',
      titel: 'Reißverschlüsse, Schnitt und Passform',
      minuten: 5,
      text: `
## Seitliche Reißverschlüsse

Viele Regenhosen haben **seitliche Reißverschlüsse** an den Beinen. Je länger, desto leichter lässt sich die Hose **über die Schuhe ziehen**, ohne sie auszuziehen.

- **Kurze Reißverschlüsse** am Knöchel: leicht, aber man muss mit Schuhen etwas fummeln.
- **Lange oder durchgehende Reißverschlüsse:** Die Hose lässt sich mit Bergschuhen an- und ausziehen. Durchgehende Reißverschlüsse sorgen zudem für Belüftung.

## Weitere Details

- **Verstellbarer Beinabschluss** mit Klett oder Druckknopf: hält die Hose eng am Schuh.
- **Kantenschutz** innen am Knöchel: robuste Verstärkung gegen Steigeisen und Schuhkanten.
- **Verstärkte Knie und Gesäß** bei Hardshell-Hosen.
- **Bund** mit Gummizug oder Kordel, manchmal mit Hosenträgern bei Skihosen.

## Die richtige Passform

- Die Regenhose wird **über** einer anderen Hose getragen. Sie muss also weit genug sein.
- **Mit Schuhen anprobieren:** Die Länge stimmt, wenn die Hose über den Schuh reicht, ohne darunter zu schleifen.
- **Knie beugen und hochsteigen:** Die Hose darf nicht spannen und nicht im Schritt ziehen.

> Praxis: Lass den Kunden die Hose über seiner Wanderhose und mit seinen Schuhen anprobieren und dabei ein paar Stufen steigen.
`,
    },
    {
      id: 'pflege',
      titel: 'Pflege und Tipps',
      minuten: 3,
      text: `
## Pflege

- **Regelmäßig waschen:** Schmutz verschlechtert Imprägnierung und Atmungsaktivität.
- **Kein Weichspüler**, mildes Flüssigwaschmittel oder Spezialwaschmittel.
- **Wärme frischt die Imprägnierung auf**, zum Beispiel im Trockner auf niedriger Stufe, wenn das Pflegeetikett es erlaubt.
- **Nachimprägnieren**, wenn das Wasser nicht mehr abperlt.

## Unterwegs

- Trocken und locker lagern, nach der Tour zum Trocknen aufhängen.
- Kleine Risse lassen sich mit Reparaturflicken flicken.

> Praxis: Wer bereits eine Regenjacke kauft, ist oft dankbar für den Hinweis auf eine passende Regenhose. Bei Dauerregen sind nasse Beine genauso unangenehm wie ein nasser Oberkörper.
`,
    },
  ],

  quiz: [
    {
      lektion: 'typen',
      frage: 'Wann ist eine Regenhose auch ohne Regen sinnvoll?',
      antworten: ['Im nassen Gras und Gebüsch', 'Bei Sonnenschein auf trockenem Asphalt', 'Nur nachts', 'Nie'],
      richtig: 0,
      erklaerung: 'Nasses Gras und Gebüsch durchnässen die Hose schnell, auch wenn es gerade nicht regnet.',
    },
    {
      lektion: 'typen',
      situation: 'Eine Kundin wandert meist im Mittelgebirge und will eine Regenhose als Reserve für den Rucksack.',
      frage: 'Welcher Typ passt?',
      antworten: ['Leichte Überziehhose', 'Schwere Hardshell-Hose für Skitouren', 'Rad-Regenhose', 'Jeans'],
      richtig: 0,
      erklaerung: 'Eine leichte Überziehhose ist klein verpackbar und günstig, als Reserve im Rucksack ideal.',
    },
    {
      lektion: 'typen',
      situation: 'Ein Kunde ist viel auf Bergtouren und Skitouren unterwegs und braucht eine sehr robuste Hose.',
      frage: 'Was empfiehlst du?',
      antworten: ['Eine Hardshell-Hose', 'Eine leichte Überziehhose', 'Eine Softshell-Hose', 'Eine Jogginghose'],
      richtig: 0,
      erklaerung: 'Hardshell-Hosen sind robust, oft verstärkt und für den Dauereinsatz am Berg gemacht.',
    },
    {
      lektion: 'typen',
      situation: 'Eine Kundin pendelt täglich mit dem Rad zur Arbeit, auch bei Regen.',
      frage: 'Welche Regenhose passt am besten?',
      antworten: ['Eine Rad-Regenhose', 'Eine Hardshell-Skihose', 'Eine weite Überziehhose ohne Beinabschluss', 'Gar keine'],
      richtig: 0,
      erklaerung: 'Rad-Regenhosen sind für die Sitzposition geschnitten, haben schmale Beine und oft Reflektoren.',
    },
    {
      lektion: 'typen',
      frage: 'Ist eine Softshell-Hose eine Regenhose?',
      antworten: [
        'Nein, sie ist meist nur wasserabweisend, nicht wasserdicht',
        'Ja, Softshell ist immer wasserdicht',
        'Ja, aber nur im Winter',
        'Ja, wenn sie schwarz ist',
      ],
      richtig: 0,
      erklaerung: 'Softshell hält leichten Regen kurz ab, für Dauerregen braucht es eine wasserdichte Regenhose.',
    },
    {
      lektion: 'technik',
      frage: 'Warum ist eine hohe Wassersäule bei Regenhosen besonders sinnvoll?',
      antworten: [
        'Beim Knien und Sitzen drückt viel Gewicht auf den Stoff',
        'Weil Hosen öfter gewaschen werden',
        'Damit die Hose wärmer ist',
        'Weil Hosen länger sind als Jacken',
      ],
      richtig: 0,
      erklaerung: 'Wer auf einem nassen Stein sitzt oder kniet, erzeugt viel Druck. Eine hohe Wassersäule schafft Reserve.',
    },
    {
      lektion: 'technik',
      frage: 'Welche Bauweise ist besonders robust und langlebig?',
      antworten: ['3-Lagen', '2,5-Lagen', 'Ungefütterte Baumwolle', 'Alle gleich'],
      richtig: 0,
      erklaerung: '3-Lagen-Hosen sind am robustesten. 2,5-Lagen sind leichter und kleiner verpackbar, aber weniger robust.',
    },
    {
      lektion: 'technik',
      frage: 'Was bedeutet „getapte Nähte“ bei einer Regenhose?',
      antworten: [
        'Die Nähte sind innen mit Band abgedichtet',
        'Die Nähte sind besonders dehnbar',
        'Die Hose hat keine Nähte',
        'Die Nähte sind außen bunt markiert',
      ],
      richtig: 0,
      erklaerung: 'Jede Naht hat Stichlöcher. Das Band innen macht die Nähte dicht.',
    },
    {
      lektion: 'details',
      frage: 'Wozu dienen lange seitliche Reißverschlüsse an einer Regenhose?',
      antworten: [
        'Man kann die Hose mit Schuhen an- und ausziehen und sie belüften',
        'Sie machen die Hose wasserdichter',
        'Sie sind nur Dekoration',
        'Damit die Hose kürzer wird',
      ],
      richtig: 0,
      erklaerung: 'Mit langen oder durchgehenden Reißverschlüssen geht das Anziehen über Bergschuhe leicht, dazu kommt Belüftung.',
    },
    {
      lektion: 'details',
      situation: 'Ein Kunde will die Regenhose unterwegs schnell überziehen, ohne seine Bergschuhe auszuziehen.',
      frage: 'Worauf achtest du?',
      antworten: [
        'Auf lange oder durchgehende seitliche Reißverschlüsse',
        'Auf eine möglichst enge Passform',
        'Auf einen Gummizug am Knöchel ohne Reißverschluss',
        'Auf die Farbe',
      ],
      richtig: 0,
      erklaerung: 'Je länger die seitlichen Reißverschlüsse, desto leichter geht die Hose über die Schuhe.',
    },
    {
      lektion: 'details',
      frage: 'Wofür ist ein Kantenschutz innen am Knöchel gedacht?',
      antworten: [
        'Er schützt vor Steigeisen und Schuhkanten',
        'Er hält die Socken trocken',
        'Er ist eine Tasche für Schlüssel',
        'Er macht die Hose wärmer',
      ],
      richtig: 0,
      erklaerung: 'Die robuste Verstärkung verhindert, dass Steigeisen oder Schuhkanten die Hose aufreißen.',
    },
    {
      lektion: 'details',
      frage: 'Wie probiert man eine Regenhose richtig an?',
      antworten: [
        'Über der Wanderhose und mit Schuhen, dabei Knie beugen und Stufen steigen',
        'Nur in Unterwäsche und barfuß',
        'Im Sitzen ohne Bewegung',
        'Gar nicht, die Größe der Jeans reicht',
      ],
      richtig: 0,
      erklaerung: 'Die Regenhose wird über einer anderen Hose getragen. Mit Schuhen und in Bewegung zeigt sich, ob Länge und Weite passen.',
    },
    {
      lektion: 'details',
      frage: 'Wann stimmt die Länge einer Regenhose?',
      antworten: [
        'Wenn sie über den Schuh reicht, ohne darunter zu schleifen',
        'Wenn sie in der Mitte der Wade endet',
        'Wenn man sie zweimal umkrempeln muss',
        'Die Länge ist egal',
      ],
      richtig: 0,
      erklaerung: 'Die Hose soll den Schuhschaft überdecken, damit kein Wasser hineinläuft, aber nicht unter der Sohle schleifen.',
    },
    {
      lektion: 'pflege',
      frage: 'Was sollte man beim Waschen einer Regenhose nicht verwenden?',
      antworten: ['Weichspüler', 'Mildes Flüssigwaschmittel', 'Spezialwaschmittel', 'Den Schonwaschgang'],
      richtig: 0,
      erklaerung: 'Weichspüler verschlechtert Imprägnierung und Atmungsaktivität.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie lässt sich die Imprägnierung einer Regenhose auffrischen?',
      antworten: [
        'Mit Wärme, zum Beispiel im Trockner auf niedriger Stufe, wenn das Etikett es erlaubt',
        'Mit Weichspüler',
        'Durch Lagern im Keller',
        'Gar nicht',
      ],
      richtig: 0,
      erklaerung: 'Wärme frischt die Imprägnierung auf. Perlt das Wasser trotzdem nicht mehr ab, wird nachimprägniert.',
    },
  ],
};
