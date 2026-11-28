// Modul: Regenjacken und Schichtenprinzip
// ENTWURF – fachlich noch zu prüfen (vor allem die Zahlenwerte).
// Aufbau wie in wanderschuhe.js beschrieben.

export default {
  id: 'regenjacken',
  titel: 'Regenjacken und Schichtenprinzip',
  kurz: 'Schichten, Wassersäule, Atmungsaktivität und Pflege',
  symbol: '🧥',
  status: 'Entwurf',
  beschreibung:
    'Was eine gute Regenjacke ausmacht, wie man Werte richtig erklärt und warum „undichte“ Jacken oft nur Pflege brauchen.',

  lektionen: [
    {
      id: 'schichten',
      titel: 'Das Schichtenprinzip',
      minuten: 4,
      text: `
Statt einer dicken Jacke tragen Outdoorer mehrere dünne Schichten. So lässt sich die Kleidung an Wetter und Anstrengung anpassen: ausziehen beim Aufstieg, anziehen in der Pause.

| Schicht | Aufgabe | Typische Materialien |
|---|---|---|
| 1. Basisschicht | Schweiß von der Haut wegleiten | Merinowolle, Polyester, Polypropylen |
| 2. Isolationsschicht | Wärme speichern | Fleece, Daune, Kunstfaser |
| 3. Wetterschutz | Wind und Regen abhalten | Hardshell, Softshell |

## Warum keine Baumwolle?

Baumwolle saugt Schweiß auf, trocknet langsam und kühlt dann aus. Für die Basisschicht ist sie deshalb ungeeignet.

## Merino oder Synthetik?

- **Merino:** wärmt auch feucht noch gut, riecht kaum, fühlt sich angenehm an. Dafür teurer und empfindlicher.
- **Synthetik:** trocknet schneller, ist robust und günstiger, nimmt aber schneller Geruch an.

> Tipp: Frag nach, was der Kunde unter der Jacke trägt. Oft steckt hinter „Ich schwitze in meiner Jacke“ ein Baumwollshirt.
`,
    },
    {
      id: 'wassersaeule',
      titel: 'Wasserdicht: die Wassersäule',
      minuten: 4,
      text: `
Die **Wassersäule** gibt an, wie viel Wasserdruck ein Stoff aushält, bevor Wasser durchdrückt. Gemessen wird in Millimetern: 10.000 mm bedeuten, dass der Stoff dem Druck einer 10 m hohen Wassersäule standhält.

## Wie viel ist genug?

Als Faustwert gilt ein Stoff ab etwa 1.300 mm als wasserdicht (angelehnt an die Norm EN 343). Outdoorjacken liegen meist deutlich darüber, oft zwischen 10.000 und 30.000 mm. Der Grund: Rucksackgurte, Knien oder Sitzen auf nassem Boden erzeugen viel mehr Druck als Regen allein.

## Mehr als nur der Stoff

Eine Jacke ist nur so dicht wie ihre Schwachstellen:

- **Getapte Nähte:** Die Nähte sind innen mit Band abgedichtet.
- **Reißverschlüsse:** wasserabweisend beschichtet oder mit Abdeckleiste.
- **Kapuze:** einstellbar, mit Schirm, damit kein Wasser ins Gesicht läuft.
- **Bündchen und Saum:** verstellbar, damit kein Wasser hineinzieht.

> Merke: Die Wassersäule allein macht keine gute Regenjacke. Nähte, Reißverschlüsse und Schnitt gehören zur Beratung dazu.
`,
    },
    {
      id: 'atmung',
      titel: 'Atmungsaktivität und Membranen',
      minuten: 5,
      text: `
Beim Gehen gibt der Körper Wasserdampf ab. Eine atmungsaktive Jacke lässt diesen Dampf nach außen, Regen aber nicht hinein.

## Woran man Atmungsaktivität erkennt

- **RET-Wert** (Wasserdampfdurchgangswiderstand): **Je niedriger, desto atmungsaktiver.**
- **MVTR:** Gramm Wasserdampf pro m² in 24 Stunden. **Je höher, desto besser.** Hersteller messen unterschiedlich, die Werte sind darum schwer vergleichbar.

| RET-Wert | Einstufung |
|---|---|
| unter 6 | sehr gut atmungsaktiv |
| 6 bis 13 | gut |
| 13 bis 20 | befriedigend |
| über 20 | kaum atmungsaktiv |

## Membrantypen

- **Mikroporös:** winzige Poren, zu klein für Wassertropfen, groß genug für Dampf (z. B. ePTFE- oder ePE-Membranen).
- **Porenfrei (hydrophil):** Der Dampf wandert durch das Material hindurch (z. B. Membranen aus Polyurethan oder Polyester).

## 2-Lagen, 2,5-Lagen, 3-Lagen

- **2-Lagen:** Membran auf dem Oberstoff, innen ein loses Futter. Bequem, eher für Alltag und leichte Touren.
- **2,5-Lagen:** innen nur eine dünne Schutzschicht. Sehr leicht und klein verpackbar, aber weniger robust.
- **3-Lagen:** Membran fest zwischen Oberstoff und Innenfutter. Robust und langlebig, ideal für häufige Nutzung mit Rucksack.

> Achtung: Keine Jacke ist bei starker Anstrengung schwitzfrei. Belüftungsreißverschlüsse unter den Armen helfen oft mehr als ein etwas besserer RET-Wert.
`,
    },
    {
      id: 'pflege',
      titel: 'Imprägnierung und Pflege',
      minuten: 4,
      text: `
Der Oberstoff einer Regenjacke ist mit einer **Imprägnierung** (englisch DWR, durable water repellent) behandelt. Sie sorgt dafür, dass Wasser abperlt.

## Das häufigste Missverständnis

Lässt die Imprägnierung nach, saugt sich der Oberstoff mit Wasser voll. Die Membran bleibt dicht, aber Wasserdampf kommt kaum noch nach außen. Der Schweiß schlägt sich innen nieder, und der Kunde denkt: „Meine Jacke ist undicht.“

> Praxis: Bei Reklamationen wegen „undichter“ Jacken zuerst fragen, wie die Jacke gepflegt wurde und ob der Oberstoff noch abperlt.

## Pflege erklären

- **Regelmäßig waschen:** Schmutz und Hautfett verschlechtern Imprägnierung und Atmungsaktivität.
- **Spezialwaschmittel oder mildes Flüssigwaschmittel**, kein Weichspüler, kein Pulver.
- **Wärme frischt die Imprägnierung auf:** Trockner auf niedriger Stufe, wenn das Pflegeetikett es erlaubt.
- **Nachimprägnieren**, wenn das Wasser trotz Wäsche nicht mehr abperlt.

## PFC-frei

Die Branche stellt auf Imprägnierungen ohne PFC (PFAS) um, weil sich diese Stoffe in der Umwelt kaum abbauen. PFC-freie Imprägnierungen sind etwas weniger schmutz- und ölabweisend. Die Jacke braucht daher etwas häufiger Pflege.

> Merke: Eine gepflegte Jacke funktioniert länger. Das ist der beste Grund, Pflegemittel zu empfehlen.
`,
    },
  ],

  quiz: [
    {
      lektion: 'schichten',
      frage: 'Welches Shirt eignet sich am wenigsten als Basisschicht?',
      antworten: ['Baumwollshirt', 'Merinoshirt', 'Polyestershirt', 'Shirt aus Polypropylen'],
      richtig: 0,
      erklaerung: 'Baumwolle saugt Schweiß auf, trocknet langsam und kühlt dann aus.',
    },
    {
      lektion: 'atmung',
      frage: 'Welche Jacke ist laut RET-Wert atmungsaktiver?',
      antworten: ['Die Jacke mit RET 5', 'Die Jacke mit RET 15', 'Beide gleich', 'Das lässt sich am RET-Wert nicht ablesen'],
      richtig: 0,
      erklaerung: 'Beim RET-Wert gilt: je niedriger, desto atmungsaktiver. RET 5 ist sehr gut, RET 15 nur befriedigend.',
    },
    {
      lektion: 'wassersaeule',
      frage: 'Warum haben Outdoorjacken oft eine Wassersäule von 10.000 mm und mehr?',
      antworten: [
        'Rucksackgurte, Knien und Sitzen erzeugen viel mehr Druck als Regen allein',
        'Weil es gesetzlich vorgeschrieben ist',
        'Damit die Jacke wärmer hält',
        'Damit die Jacke leichter wird',
      ],
      richtig: 0,
      erklaerung: 'Wo Druck auf den Stoff kommt, drückt Wasser leichter durch. Eine hohe Wassersäule schafft hier Reserve.',
    },
    {
      situation:
        'Ein Kunde kommt mit seiner zwei Jahre alten Regenjacke: „Die ist undicht, innen bin ich immer nass.“ Gewaschen hat er sie noch nie.',
      lektion: 'pflege',
      frage: 'Was ist die wahrscheinlichste Ursache?',
      antworten: [
        'Die Imprägnierung lässt nach, der Oberstoff saugt sich voll und Schweiß schlägt sich innen nieder',
        'Die Membran ist mit Sicherheit gerissen',
        'Die Jacke war von Anfang an nicht wasserdicht',
        'Die Wassersäule halbiert sich jedes Jahr',
      ],
      richtig: 0,
      erklaerung:
        'Zuerst waschen und imprägnieren. Kommt danach immer noch Wasser durch, Nähte und Membran prüfen und gegebenenfalls reklamieren.',
    },
    {
      situation: 'Eine Kundin ist jedes Wochenende mit Rucksack unterwegs und möchte eine Jacke für viele Jahre.',
      lektion: 'atmung',
      frage: 'Welche Bauweise passt am besten?',
      antworten: ['3-Lagen', '2,5-Lagen', '2-Lagen mit losem Futter', 'Softshell ohne Membran'],
      richtig: 0,
      erklaerung: '3-Lagen-Jacken sind am robustesten und halten häufigen Einsatz mit Rucksack am besten aus.',
    },
    {
      lektion: 'pflege',
      frage: 'Was solltest du beim Waschen einer Membranjacke nicht verwenden?',
      antworten: ['Weichspüler', 'Spezialwaschmittel', 'Schonwaschgang', 'Mildes Flüssigwaschmittel'],
      richtig: 0,
      erklaerung: 'Weichspüler setzt sich im Gewebe ab und verschlechtert Imprägnierung und Atmungsaktivität.',
    },
    {
      lektion: 'wassersaeule',
      frage: 'Was gehört neben der Wassersäule unbedingt zur Beratung über Regenjacken?',
      antworten: [
        'Getapte Nähte, Reißverschlüsse und Kapuze',
        'Die Farbe des Logos',
        'Nur der Preis',
        'Die Anzahl der Taschen',
      ],
      richtig: 0,
      erklaerung: 'Eine Jacke ist nur so dicht wie ihre Schwachstellen: Nähte, Reißverschlüsse und Öffnungen.',
    },
    {
      lektion: 'schichten',
      frage: 'Was spricht bei der Basisschicht für Merinowolle?',
      antworten: [
        'Sie wärmt auch feucht noch gut und riecht kaum',
        'Sie trocknet schneller als jede Kunstfaser',
        'Sie ist günstiger und robuster als Synthetik',
        'Sie ist wasserdicht',
      ],
      richtig: 0,
      erklaerung: 'Merino wärmt feucht und nimmt kaum Geruch an. Synthetik trocknet dafür schneller und ist robuster und günstiger.',
    },
    {
      lektion: 'schichten',
      frage: 'Welche Aufgabe hat die zweite Schicht im Schichtenprinzip?',
      antworten: ['Wärme speichern', 'Wind und Regen abhalten', 'Schweiß von der Haut wegleiten', 'Vor Sonne schützen'],
      richtig: 0,
      erklaerung: 'Die Isolationsschicht aus Fleece, Daune oder Kunstfaser speichert die Wärme. Außen schützt die dritte Schicht vor Wetter.',
    },
    {
      lektion: 'wassersaeule',
      frage: 'Was bedeutet „getapte Nähte“?',
      antworten: [
        'Die Nähte sind innen mit Band abgedichtet',
        'Die Nähte sind besonders weich',
        'Die Jacke hat gar keine Nähte',
        'Die Nähte sind mit Klebeband außen verstärkt, damit sie nicht reißen',
      ],
      richtig: 0,
      erklaerung: 'Jeder Stich ist ein kleines Loch. Das Band innen dichtet die Nähte ab.',
    },
    {
      lektion: 'atmung',
      situation: 'Ein Kunde sucht eine sehr leichte Regenjacke, die möglichst klein in den Rucksack passt. Er nutzt sie nur für gelegentliche Schauer.',
      frage: 'Welche Bauweise passt?',
      antworten: ['2,5-Lagen', '3-Lagen für den Dauereinsatz', 'Dicke Winterjacke', 'Softshell ohne Membran'],
      richtig: 0,
      erklaerung: '2,5-Lagen-Jacken sind sehr leicht und klein verpackbar. Für gelegentlichen Einsatz passt das gut, für Dauerbelastung sind sie weniger robust.',
    },
    {
      lektion: 'atmung',
      frage: 'Was gilt beim MVTR-Wert einer Jacke?',
      antworten: [
        'Je höher, desto mehr Wasserdampf kommt durch, also desto atmungsaktiver',
        'Je niedriger, desto atmungsaktiver',
        'Er gibt die Wassersäule an',
        'Er gibt das Gewicht der Jacke an',
      ],
      richtig: 0,
      erklaerung: 'Der MVTR misst, wie viel Gramm Wasserdampf pro m² in 24 Stunden durchkommen. Beim RET-Wert ist es umgekehrt: je niedriger, desto besser.',
    },
    {
      lektion: 'pflege',
      frage: 'Wie lässt sich die Imprägnierung einer Regenjacke nach dem Waschen auffrischen?',
      antworten: [
        'Mit Wärme, zum Beispiel im Trockner auf niedriger Stufe, wenn das Pflegeetikett es erlaubt',
        'Mit Weichspüler',
        'Durch Lagern in der feuchten Garage',
        'Gar nicht, Imprägnierung ist nach dem ersten Waschen weg',
      ],
      richtig: 0,
      erklaerung: 'Wärme frischt die Imprägnierung auf. Perlt das Wasser danach immer noch nicht ab, wird nachimprägniert.',
    },
  ],
};
