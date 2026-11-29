// Gesprächstraining: Kundengespräche mit Verzweigungen.
// ENTWURF – fachlich noch zu prüfen.
//
// So ist ein Gespräch aufgebaut:
//   id, titel, modul (id des passenden Moduls), kunde { name, symbol, info }, start (erster Schritt)
//   schritte: { schrittId: { kunde: 'Was der Kunde sagt', optionen: [...] } }
//   Eine Option: { text, bewertung: 'gut' | 'ok' | 'schlecht', feedback, weiter: 'naechsterSchritt' }
//   Ein Schritt mit ende: true beendet das Gespräch.
// Die Antworten werden in der App gemischt.
//
// Tipp für neue Gespräche: Alle Antworten sollen freundlich und plausibel klingen
// und etwa gleich lang sein. Der Unterschied liegt im Fachwissen und in der Reihenfolge.

export const gespraeche = [
  {
    id: 'alpenueberquerung',
    titel: 'Schuhe für die Alpenüberquerung',
    modul: 'wanderschuhe',
    kunde: { name: 'Sabine', symbol: '👩', info: 'Mitte 40, wandert regelmäßig im Mittelgebirge und plant ihre erste Alpenüberquerung.' },
    start: 'start',
    schritte: {
      start: {
        kunde: 'Hallo! Ich brauche neue Wanderschuhe. Nächsten Sommer will ich über die Alpen.',
        optionen: [
          { text: 'Schön! Was haben Sie genau vor: welche Route, wie viele Tage, und mit wie viel Gepäck sind Sie unterwegs?', bewertung: 'gut', feedback: 'Offene Frage zum Einsatz: Genau so beginnt eine gute Beratung.', weiter: 'route' },
          { text: 'Gern! Soll es eher ein leichter, flexibler Schuh sein oder ein fester Stiefel?', bewertung: 'ok', feedback: 'Eine Entweder-oder-Frage: Viele Kunden können das noch nicht beantworten. Frag besser offen nach dem Einsatz, dann ergibt sich der Schuh.', weiter: 'route' },
          { text: 'Gern! Für die Alpen nehmen die meisten einen festen Bergstiefel, ich hole Ihnen mal zwei.', bewertung: 'schlecht', feedback: 'Klingt hilfsbereit, aber du empfiehlst, bevor du den Bedarf kennst.', weiter: 'skeptisch' },
        ],
      },
      skeptisch: {
        kunde: 'Hm, die sehen ziemlich schwer aus. Ich weiß gar nicht, ob ich so feste brauche …',
        optionen: [
          { text: 'Das klären wir gleich. Erzählen Sie mir kurz: welche Route, wie lange und mit wie viel Gepäck?', bewertung: 'gut', feedback: 'Gut gerettet: zurück zur Bedarfsermittlung.', weiter: 'route' },
          { text: 'Feste Schuhe geben in den Bergen viel Halt. Probieren Sie trotzdem gern beide einmal an.', bewertung: 'ok', feedback: 'Freundlich, aber du verteidigst deine Auswahl, statt den Bedarf zu klären.', weiter: 'route' },
          { text: 'Etwas schwerer heißt in den Bergen auch sicherer, das lohnt sich auf jeden Fall für so eine lange Tour.', bewertung: 'schlecht', feedback: 'Steifer und schwerer ist nicht automatisch besser. Und der Bedarf ist weiter unklar.', weiter: 'route' },
        ],
      },
      route: {
        kunde: 'Den E5 von Oberstdorf nach Meran, sechs Tage mit Hüttenübernachtung. Mein Rucksack wiegt etwa 9 Kilo. Steigeisen brauche ich nicht.',
        optionen: [
          { text: 'Dann schauen wir bei Kategorie B: stabil genug für Gepäck und Bergwege, rollt aber noch angenehm ab.', bewertung: 'gut', feedback: 'Mehrtägiges Bergwandern mit Gepäck ist das typische Einsatzgebiet von Kategorie B.', weiter: 'ballen' },
          { text: 'Da passt Kategorie B oder B/C. Mit B/C haben Sie im Fels noch etwas mehr Reserve.', bewertung: 'ok', feedback: 'B/C ist für anspruchsvolle Bergtouren und leichte Hochtouren gedacht. Für den E5 ohne Steigeisen wäre der Schuh steifer als nötig. B ist die passende Wahl.', weiter: 'ballen' },
          { text: 'Für die Alpen würde ich Kategorie C nehmen, dann sind Sie auf allen Wegen und bei jedem Wetter auf der sicheren Seite.', bewertung: 'schlecht', feedback: 'Mehr Kategorie ist nicht automatisch besser. Ein C-Schuh wäre auf dem E5 unnötig steif und unbequem.', weiter: 'ballen' },
        ],
      },
      ballen: {
        kunde: 'Klingt gut. Ach, bei meinen alten Schuhen hatte ich übrigens immer Druck innen am großen Zeh, am Ballen.',
        optionen: [
          { text: 'Gut zu wissen. Stellen Sie sich bitte einmal mit Socke auf die Einlegesohle, dann sehen wir, wo es eng wird.', bewertung: 'gut', feedback: 'Die Einlegesohle zeigt dir sofort Länge und Breite und wo genau es drückt.', weiter: 'einlegesohle' },
          { text: 'Gut zu wissen. Dann achten wir einfach darauf, dass der Schuh vorne im Zehenbereich schön breit und weich geschnitten ist.', bewertung: 'ok', feedback: 'Richtige Richtung, aber du prüfst nicht, wo genau es drückt. Mit der Einlegesohle siehst du es sofort.', weiter: 'einlegesohle' },
          { text: 'Gut zu wissen. Dann nehmen wir am besten eine halbe Nummer größer als bei Ihren alten Schuhen.', bewertung: 'schlecht', feedback: 'Eine größere Nummer macht den Schuh vor allem länger, nicht breiter am Ballen. Die Ferse würde rutschen.', weiter: 'einlegesohle' },
        ],
      },
      einlegesohle: {
        kunde: 'Vorne ist etwa eine Daumenbreite Platz. Aber innen am Ballen stehe ich über den Rand. Sonst ist mein Fuß eher schmal.',
        optionen: [
          { text: 'Das klingt nach Hallux valgus. Hanwag hat einen Bunion-Leisten, nur am Ballen breiter, den probieren wir.', bewertung: 'gut', feedback: 'Genau: schmaler Fuß mit Hallux. Der Bunion-Leisten gibt am Ballen Platz, ohne an der Ferse zu weit zu sein.', weiter: 'abschluss' },
          { text: 'Dann probieren wir Meindl Comfort Fit. Der ist rundum breiter geschnitten und geht bei so etwas eigentlich immer gut.', bewertung: 'ok', feedback: 'Comfort Fit geht bei Hallux oft gut. Bei einem sonst schmalen Fuß kann er aber an Ferse und Mittelfuß zu weit sein. Hanwag Bunion wäre hier die erste Wahl.', weiter: 'abschluss' },
          { text: 'Dann probieren wir La Sportiva. Die Schuhe sind vorne sehr angenehm und präzise geschnitten.', bewertung: 'schlecht', feedback: 'La Sportiva fällt grob eher schmal aus, also genau das Falsche bei Druck am Ballen.', weiter: 'abschluss' },
        ],
      },
      abschluss: {
        kunde: 'Okay, der Schuh fühlt sich gut an. Was muss ich noch beachten?',
        optionen: [
          { text: 'Gehen Sie bitte einmal über die Rampe bergab. Danach zeige ich Ihnen, wie Sie ihn einlaufen und mit Wachs pflegen.', bewertung: 'gut', feedback: 'Rampe testen, Einlaufen und Pflege erklären: So wird aus dem Kauf eine gute Erfahrung.', weiter: 'ende-gut' },
          { text: 'Prima. Dann zeige ich Ihnen noch kurz, wie Sie ihn mit Wachs pflegen, und wir gehen zur Kasse.', bewertung: 'ok', feedback: 'Pflege erklärt, aber ohne Rampentest weißt du nicht, ob die Zehen bergab vorne anstoßen.', weiter: 'ende-ok' },
          { text: 'Prima. Zur Pflege imprägnieren Sie ihn einfach regelmäßig mit einem guten Spray, dann bleibt das Leder lange schön und dicht.', bewertung: 'schlecht', feedback: 'Imprägnieren allein bringt bei Leder nichts, es braucht Schuhwachs. Und der Rampentest fehlt.', weiter: 'ende-ok' },
        ],
      },
      'ende-gut': { kunde: 'Super, vielen Dank! So eine gute Beratung hatte ich noch nie. Ich komme wieder.', ende: true },
      'ende-ok': { kunde: 'Okay, danke. Mal sehen, wie er sich auf der Tour macht.', ende: true },
    },
  },

  {
    id: 'undichte-jacke',
    titel: 'Die „undichte“ Regenjacke',
    modul: 'regenjacken',
    kunde: { name: 'Herr Krüger', symbol: '👨', info: 'Kommt verärgert mit seiner zwei Jahre alten Regenjacke in den Laden.' },
    start: 'start',
    schritte: {
      start: {
        kunde: 'Ihre Jacke ist undicht! Beim letzten Regen war ich innen klatschnass.',
        optionen: [
          { text: 'Das ist ärgerlich, das verstehe ich. Darf ich sie mir ansehen? Wie haben Sie die Jacke bisher gepflegt?', bewertung: 'gut', feedback: 'Verständnis zeigen und nachfragen: So nimmst du den Ärger raus und findest die Ursache.', weiter: 'pflege' },
          { text: 'Das tut mir leid. Haben Sie den Kassenbon dabei? Dann schicke ich die Jacke direkt zur Prüfung an den Hersteller ein.', bewertung: 'ok', feedback: 'Formal korrekt, aber vorschnell: Meist ist die Jacke gar nicht defekt. Erst die Ursache klären.', weiter: 'pflege' },
          { text: 'Das tut mir leid. Bei einer Membranjacke ist das eigentlich ausgeschlossen, da kommt kein Wasser durch.', bewertung: 'schlecht', feedback: 'Höflich verpackt, aber du widersprichst dem Kunden. Das verschärft den Ärger.', weiter: 'veraergert' },
        ],
      },
      veraergert: {
        kunde: 'Ausgeschlossen? Ich war doch klatschnass!',
        optionen: [
          { text: 'Das glaube ich Ihnen. Finden wir heraus, woher die Nässe kommt: Haben Sie die Jacke schon mal gewaschen?', bewertung: 'gut', feedback: 'Gut gerettet: ernst nehmen und zur Ursache zurückkehren.', weiter: 'pflege' },
          { text: 'Das glaube ich Ihnen. Dann schicken wir sie am besten zum Hersteller, der prüft das genau.', bewertung: 'ok', feedback: 'Der Kunde ist beruhigt, aber die Ursache bleibt unklar. Die Einsendung ist wahrscheinlich unnötig.', weiter: 'pflege' },
          { text: 'Das glaube ich Ihnen. Vielleicht war es aber auch einfach Schweiß, beim Wandern mit Rucksack schwitzt man ja stark.', bewertung: 'schlecht', feedback: 'Halb richtig, aber so klingt es nach Ausrede. Erst nachfragen, dann erklären.', weiter: 'pflege' },
        ],
      },
      pflege: {
        kunde: 'Gewaschen? Nein, nie. Die soll doch wasserdicht sein.',
        optionen: [
          { text: 'Dann vermute ich: Die Imprägnierung lässt nach, der Oberstoff saugt sich voll, und Ihr Schweiß kommt nicht mehr raus.', bewertung: 'gut', feedback: 'Genau: Die Membran ist meist in Ordnung. Der vollgesogene Oberstoff blockiert den Dampf, und Schweiß schlägt sich innen nieder.', weiter: 'loesung' },
          { text: 'Dann ist wahrscheinlich die Imprägnierung verbraucht, und die Jacke lässt dadurch jetzt Wasser durch.', bewertung: 'ok', feedback: 'Ursache richtig erkannt, Erklärung falsch: Die Membran bleibt dicht. Das Problem ist, dass der Schweiß nicht mehr nach außen kommt.', weiter: 'loesung' },
          { text: 'Dann hat sich die Membran wahrscheinlich mit der Zeit durch Schmutz und Hautfett zugesetzt und ist inzwischen beschädigt.', bewertung: 'schlecht', feedback: 'Vorschnell. Meist liegt es an der nachlassenden Imprägnierung, nicht an einer kaputten Membran.', weiter: 'loesung' },
        ],
      },
      loesung: {
        kunde: 'Ach so. Und was soll ich jetzt machen?',
        optionen: [
          { text: 'Mit Spezialwaschmittel ohne Weichspüler waschen, dann Wärme zum Auffrischen. Hilft das nicht, prüfen wir eine Reklamation.', bewertung: 'gut', feedback: 'Klare Anleitung und ein faires Angebot, falls es doch ein Defekt ist.', weiter: 'waschmittel' },
          { text: 'Mit Spezialwaschmittel waschen und danach direkt mit einem Spray gründlich nachimprägnieren. Dann ist sie wieder so gut wie neu.', bewertung: 'ok', feedback: 'Fast. Oft reicht schon Wärme, um die Imprägnierung aufzufrischen. Und biete eine Reklamation an, falls es danach nicht hilft.', weiter: 'waschmittel' },
          { text: 'Mit mildem Waschmittel und etwas Weichspüler waschen, das macht den Stoff wieder schön geschmeidig.', bewertung: 'schlecht', feedback: 'Weichspüler schadet Imprägnierung und Atmungsaktivität.', weiter: 'waschmittel' },
        ],
      },
      waschmittel: {
        kunde: 'Und wo bekomme ich so ein Waschmittel?',
        optionen: [
          { text: 'Hier bei uns. Ich zeige Ihnen gern ein Waschmittel und eine Imprägnierung, die genau zu Ihrer Jacke passen.', bewertung: 'gut', feedback: 'Pflegemittel empfehlen, weil sie das Problem lösen: hilfreich statt aufdringlich.', weiter: 'ende-gut' },
          { text: 'Das gibt es bei uns und auch in vielen Drogerien. Schauen Sie einfach in Ruhe, was Ihnen am besten passt.', bewertung: 'ok', feedback: 'Freundlich, aber du überlässt dem Kunden die Auswahl. Zeig ihm das passende Produkt.', weiter: 'ende-ok' },
          { text: 'Hier bei uns. Am besten nehmen Sie gleich das große Pflegeset mit Waschmittel, Spray und Bürste.', bewertung: 'schlecht', feedback: 'Nach einem Ärger wirkt es schnell aufdringlich, mehr zu verkaufen als nötig. Empfiehl, was das Problem löst.', weiter: 'ende-ok' },
        ],
      },
      'ende-gut': { kunde: 'Danke, das wusste ich nicht. Gut, dass ich gefragt habe!', ende: true },
      'ende-ok': { kunde: 'Na gut. Mal sehen, ob das hilft.', ende: true },
    },
  },

  {
    id: 'backpacking-asien',
    titel: 'Rucksack für Südostasien',
    modul: 'rucksaecke',
    kunde: { name: 'Lena', symbol: '👩‍🦰', info: 'Anfang 20, plant ein halbes Jahr Backpacking in Südostasien.' },
    start: 'start',
    schritte: {
      start: {
        kunde: 'Ich fliege im März für sechs Monate nach Südostasien und brauche einen großen Rucksack. Am besten 80 Liter, damit alles reinpasst.',
        optionen: [
          { text: 'Spannend! Was möchten Sie alles mitnehmen, und schlafen Sie eher in Hostels oder auch im Zelt?', bewertung: 'gut', feedback: 'Erst den Bedarf klären, bevor es um Liter geht.', weiter: 'gepaeck' },
          { text: 'Spannend! Für so eine lange Reise ist ein großer Rucksack auf jeden Fall sinnvoll. Wie groß sind Sie denn?', bewertung: 'ok', feedback: 'Du bestätigst die Größe, ohne den Bedarf zu kennen. Und die Körpergröße sagt wenig, entscheidend ist die Rückenlänge.', weiter: 'gepaeck' },
          { text: 'Spannend! 80 Liter sind für sechs Monate ein guter Wert, damit bleiben Sie flexibel.', bewertung: 'schlecht', feedback: 'Bei Frauen empfehlen wir nicht mehr als 65 l. 80 Liter werden schnell zu schwer.', weiter: 'gepaeck' },
        ],
      },
      gepaeck: {
        kunde: 'Hostels, kein Zelt. Kleidung, Kulturbeutel, Laptop und ein dünner Schlafsack.',
        optionen: [
          { text: 'Dann reichen höchstens 65 Liter, eher weniger. Größere Rucksäcke werden schnell schwer, und man füllt sie trotzdem ganz.', bewertung: 'gut', feedback: 'Genau: bei Frauen nicht mehr als 65 l, und ohne Zelt reicht oft weniger.', weiter: 'passform' },
          { text: 'Dann würde ich eher 70 statt 80 Liter nehmen. Das ist ein guter Kompromiss für die lange Reise.', bewertung: 'ok', feedback: 'Die Richtung stimmt, aber bei Frauen empfehlen wir nicht mehr als 65 l. Ohne Zelt reicht oft sogar weniger.', weiter: 'passform' },
          { text: 'Dann nehmen Sie ruhig die 80 Liter. Unterwegs kauft man erfahrungsgemäß immer noch Souvenirs und Kleidung dazu.', bewertung: 'schlecht', feedback: 'Mehr Platz heißt mehr Gewicht. Für Hostels ohne Zelt ist das unnötig.', weiter: 'passform' },
        ],
      },
      passform: {
        kunde: 'Okay, überzeugt. Woran erkenne ich, ob er richtig passt?',
        optionen: [
          { text: 'Wir packen etwa 8 bis 10 Kilo hinein, legen den Hüftgurt auf den Beckenkamm und stellen danach die Schulterträger ein.', bewertung: 'gut', feedback: 'Beladen, Hüftgurt auf den Beckenkamm, dann Schulterträger und Lastkontrollriemen: die richtige Reihenfolge.', weiter: 'reise' },
          { text: 'Wir packen etwas Gewicht hinein, ziehen zuerst die Schulterträger richtig fest und schließen dann den Hüftgurt.', bewertung: 'ok', feedback: 'Gewicht ist richtig, die Reihenfolge nicht: Zuerst kommt der Hüftgurt, dann die Schulterträger.', weiter: 'reise' },
          { text: 'Wir packen etwas Gewicht hinein, und den Hüftgurt legen Sie bequem um die schmalste Stelle der Taille.', bewertung: 'schlecht', feedback: 'An der Taille rutscht der Gurt nach unten. Er gehört auf den Beckenkamm.', weiter: 'reise' },
        ],
      },
      reise: {
        kunde: 'Fühlt sich gut an. Gibt es noch etwas, das für Reisen praktisch ist?',
        optionen: [
          { text: 'Eine Frontöffnung wie beim Koffer, abdeckbare Träger fürs Gepäckband und eine Regenhülle für die Regenzeit.', bewertung: 'gut', feedback: 'Frontöffnung, abdeckbare Träger und Regenhülle: genau die Reise-Details aus der Lektion.', weiter: 'ende-gut' },
          { text: 'Eine Regenhülle ist für die Regenzeit sinnvoll. Ansonsten passt der Rucksack so, wie er ist.', bewertung: 'ok', feedback: 'Die Regenhülle ist gut, aber Frontöffnung und abdeckbare Träger fehlen, beides ist auf Reisen sehr praktisch.', weiter: 'ende-ok' },
          { text: 'Ein komplett wasserdichter Rucksack mit Rollverschluss, dann brauchen Sie in der Regenzeit gar keine Regenhülle mehr.', bewertung: 'schlecht', feedback: 'Wasserdichte Rucksäcke sind meist schlichter, mit weniger Fächern und einfacherem Tragesystem. Für Reisen ist ein normaler Rucksack mit Regenhülle die bessere Wahl.', weiter: 'ende-ok' },
        ],
      },
      'ende-gut': { kunde: 'Perfekt, jetzt freue ich mich noch mehr auf die Reise. Danke!', ende: true },
      'ende-ok': { kunde: 'Okay, danke. Ich überlege es mir noch.', ende: true },
    },
  },
];
