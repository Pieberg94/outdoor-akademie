// Glossar: Fachbegriffe mit kurzer Erklärung.
// ENTWURF – fachlich noch zu prüfen. Die Erklärungen fassen die Lektionen zusammen.
//
// begriff: Name im Glossar
// formen:  Schreibweisen, die in den Lektionen antippbar werden (Groß-/Kleinschreibung zählt).
//          Ohne Angabe wird der Begriff selbst gesucht. Endungen wie -n, -en, -s werden mit erkannt.
// modul:   Modul, in dem der Begriff erklärt wird. Die passende Lektion sucht die App selbst
//          (erste Lektion dieses Moduls, in der eine der Formen vorkommt).
// lektion: (optional) feste Lektion, falls die automatisch gefundene nicht passt
// text:    kurze Erklärung, ein bis drei Sätze

export const glossar = [
  // ---------- Bekleidung ----------
  {
    begriff: 'Schichtenprinzip',
    modul: 'regenjacken',
    text: 'Mehrere dünne Schichten statt einer dicken Jacke: Die Basisschicht leitet Schweiß von der Haut weg, die Isolationsschicht speichert Wärme, der Wetterschutz hält Wind und Regen ab. So lässt sich die Kleidung an Wetter und Anstrengung anpassen.',
  },
  {
    begriff: 'Basisschicht',
    formen: ['Basisschicht', 'Base Layer'],
    modul: 'baselayer',
    text: 'Die Schicht direkt auf der Haut, auch Base Layer genannt. Ihre wichtigste Aufgabe: Schweiß von der Haut wegleiten, damit man nicht nass wird und auskühlt.',
  },
  {
    begriff: 'Isolationsschicht',
    modul: 'regenjacken',
    text: 'Die zweite Schicht im Schichtenprinzip. Sie speichert Wärme, typisch sind Fleece, Daune oder Kunstfaser.',
  },
  {
    begriff: 'Hardshell',
    modul: 'regenhosen',
    text: 'Robuste, wasserdichte Außenschicht mit Membran. Gehört als Wetterschutz über die anderen Schichten, zum Beispiel über eine Daunenjacke, die selbst nur wasserabweisend ist.',
  },
  {
    begriff: 'Softshell',
    modul: 'regenhosen',
    text: 'Außenschicht, die meist nur wasserabweisend ist, nicht wasserdicht. Für Dauerregen ist sie keine Regenjacke oder Regenhose.',
  },
  {
    begriff: 'Membran',
    modul: 'regenjacken',
    text: 'Hauchdünne Schicht in Jacke, Hose oder Schuh, die Wasserdampf nach außen lässt, Regen aber nicht hinein. Mikroporöse Membranen haben winzige Poren, porenfreie lassen den Dampf durch das Material wandern.',
  },
  {
    begriff: 'Wassersäule',
    modul: 'regenjacken',
    text: 'Gibt in Millimetern an, wie viel Wasserdruck ein Stoff aushält, bevor Wasser durchdrückt. Ab etwa 1.300 mm gilt ein Stoff als wasserdicht, Outdoorjacken liegen meist zwischen 10.000 und 30.000 mm, weil Rucksackgurte, Knien und Sitzen viel Druck erzeugen.',
  },
  {
    begriff: 'RET-Wert',
    modul: 'regenjacken',
    text: 'Wasserdampfdurchgangswiderstand, ein Maß für die Atmungsaktivität. Je niedriger, desto atmungsaktiver: unter 6 sehr gut, über 20 kaum atmungsaktiv.',
  },
  {
    begriff: 'MVTR',
    modul: 'regenjacken',
    text: 'Gramm Wasserdampf, die in 24 Stunden durch einen Quadratmeter Stoff gehen. Je höher, desto besser. Hersteller messen unterschiedlich, die Werte sind darum schwer vergleichbar.',
  },
  {
    begriff: 'Imprägnierung',
    formen: ['Imprägnierung', 'DWR'],
    modul: 'regenjacken',
    text: 'Behandlung des Oberstoffs (englisch DWR), damit Wasser abperlt. Lässt sie nach, saugt sich der Oberstoff voll, der Schweiß kommt nicht mehr hinaus und die Jacke wirkt undicht, obwohl die Membran dicht ist.',
  },
  {
    begriff: 'Getapte Nähte',
    formen: ['Getapte Nähte', 'getapte Nähte', 'getapten Nähte'],
    modul: 'regenjacken',
    text: 'Nähte, die innen mit einem Band abgedichtet sind. Neben der Wassersäule gehören Nähte, Reißverschlüsse und Schnitt zur Beratung.',
  },
  {
    begriff: '2-, 2,5- und 3-Lagen',
    formen: ['2-Lagen', '2,5-Lagen', '3-Lagen'],
    modul: 'regenjacken',
    text: 'Aufbau einer Membranjacke. 2-Lagen: Membran auf dem Oberstoff, innen loses Futter, bequem. 2,5-Lagen: innen nur eine dünne Schutzschicht, sehr leicht, weniger robust. 3-Lagen: Membran fest zwischen Oberstoff und Innenfutter, robust und langlebig.',
  },
  {
    begriff: 'Füllkraft (cuin)',
    formen: ['Füllkraft', 'cuin', 'Bauschkraft'],
    modul: 'winterjacken',
    text: 'Gibt an, wie stark sich Daune aufbauscht. Je höher, desto mehr Wärme pro Gramm: um 600 cuin ist gut, ab etwa 800 cuin sehr hochwertig. Dauerhaft zusammengedrückt verliert die Füllung ihre Bauschkraft.',
  },
  {
    begriff: 'Daunen-Federn-Verhältnis',
    modul: 'winterjacken',
    text: 'Anteil von Daunen und Federn in der Füllung, zum Beispiel 90/10. Je mehr Daune, desto leichter und wärmer.',
  },
  {
    begriff: 'Kältebrücke',
    modul: 'winterjacken',
    text: 'Stelle mit kaum Isolation, an der Wärme verloren geht. Typisch bei durchgesteppten Daunenjacken: Dort sind Außen- und Innenstoff direkt zusammengenäht.',
  },
  {
    begriff: 'Box-Wall',
    modul: 'winterjacken',
    text: 'Kammerkonstruktion: Stoffstege trennen die Kammern, die Füllung ist überall gleich dick. Wärmer als durchgesteppt, aber aufwendiger gebaut.',
  },
  {
    begriff: 'Merino',
    modul: 'baselayer',
    lektion: 'merino',
    text: 'Feine Wolle vom Merinoschaf. Wärmt auch feucht, nimmt kaum Geruch an und ist weich auf der Haut. Trocknet aber langsamer, ist weniger robust und teurer als Synthetik.',
  },
  {
    begriff: 'Mulesing',
    formen: ['Mulesing', 'mulesingfrei'],
    modul: 'baselayer',
    text: 'Schmerzhafte Praxis, bei der Schafen Hautstücke am Hinterteil entfernt werden, um Fliegenbefall vorzubeugen. Viele Hersteller verwenden nur mulesingfreie Wolle.',
  },
  {
    begriff: 'Grammatur',
    modul: 'baselayer',
    text: 'Gewicht eines Quadratmeters Stoff in Gramm pro Quadratmeter (g/m²). Je höher die Zahl, desto dicker und wärmer der Stoff.',
  },
  {
    begriff: 'Leisten',
    modul: 'wanderschuhe',
    lektion: 'marken-passform',
    text: 'Die Form, über die ein Schuh gefertigt wird. Er bestimmt, ob ein Schuh eher breit oder schmal ausfällt. Jeder Hersteller baut auf eigenen Leisten.',
  },
  {
    begriff: 'Hallux valgus',
    modul: 'wanderschuhe',
    text: 'Fehlstellung, bei der die große Zehe schräg in Richtung der anderen Zehen steht. Das Großzehengrundgelenk tritt seitlich als Ballen hervor (englisch „bunion“) und drückt in normalen Schuhen.',
  },
  {
    begriff: 'Bunion-Leisten',
    formen: ['Bunion-Leisten', 'Hanwag Bunion'],
    modul: 'wanderschuhe',
    text: 'Leisten von Hanwag, der nur an der Großzehenseite breiter ist, nicht im ganzen Vorfuß. Gut bei Hallux valgus und sonst eher schmalem Fuß.',
  },
  {
    begriff: 'Comfort Fit',
    modul: 'wanderschuhe',
    text: 'Extra breiter Schnitt von Meindl, rundum breiter geschnitten. Für sehr breite Füße und oft auch gut bei Hallux valgus.',
  },
  {
    begriff: 'Schuhkategorien A bis D',
    formen: ['Kategorie A', 'Kategorie B', 'Kategorie C', 'Kategorie D'],
    modul: 'wanderschuhe',
    text: 'A: Freizeit und leichte Wanderungen, flexibel. B: Trekking und Bergwandern, stabil. C: alpine Touren und Gletscher, steif, für halbautomatische Steigeisen. D: Hochtouren und Expeditionen, sehr steif, für Automatik-Steigeisen.',
  },
  {
    begriff: 'Steigeisenbindung',
    formen: ['Kipphebel', 'Fersenkante', 'Riemenbindung'],
    modul: 'wanderschuhe',
    text: 'Die Kanten am Schuh entscheiden: keine Kanten, nur Riemenbindung. Fersenkante: halbautomatisch, vorn Körbchen mit Riemen, hinten Kipphebel. Kanten vorn und hinten: automatisch, vorn Drahtbügel, hinten Kipphebel.',
  },
  {
    begriff: 'Schuhwachs',
    modul: 'wanderschuhe',
    text: 'Pflege für alle Lederschuhe: nach dem Säubern auftragen, einwirken lassen, Rest abpolieren. Hält das Leder geschmeidig. Kein Schuhfett bei Membranschuhen, Fett verstopft die Poren der Membran.',
  },
  {
    begriff: 'NosiLife',
    modul: 'insektenschutz',
    text: 'Insektenschutz-Technologie von Craghoppers. Der Wirkstoff ist in die Faser eingearbeitet. Seit 2024 ein pflanzlicher Wirkstoff aus Zitroneneukalyptus-Öl, ältere Modelle enthalten Permethrin.',
  },
  {
    begriff: 'Permethrin',
    modul: 'insektenschutz',
    text: 'Synthetischer Wirkstoff gegen Insekten, der in älteren NosiLife-Modellen steckt. Welcher Wirkstoff drin ist, steht auf dem Etikett.',
  },

  // ---------- Ausrüstung ----------
  {
    begriff: 'Rückenlänge',
    modul: 'rucksaecke',
    text: 'Abstand vom 7. Halswirbel (C7) bis zur Linie zwischen den Beckenkämmen. Entscheidet über die Rucksackgröße, nicht die Körpergröße.',
  },
  {
    begriff: 'Beckenkamm',
    modul: 'rucksaecke',
    text: 'Oberer Rand des Beckenknochens, seitlich direkt unter der Taille. Hier sitzt der Hüftgurt, etwa zur Hälfte darüber und zur Hälfte darunter.',
  },
  {
    begriff: 'Hüftgurt',
    modul: 'rucksaecke',
    text: 'Gurt, der den größten Teil der Last auf die Hüfte bringt, häufig ist von etwa 70 bis 80 % die Rede. Er gehört auf den Beckenkamm, nicht auf die Taille.',
  },
  {
    begriff: 'Lastkontrollriemen',
    modul: 'rucksaecke',
    text: 'Riemen von den Schulterträgern zum Rucksack. Bei großen Trekkingrucksäcken läuft er im Winkel von 30 bis 45 Grad nach hinten oben und zieht die Last nah an den Körper.',
  },
  {
    begriff: 'Netzrücken',
    modul: 'rucksaecke',
    text: 'Gespanntes Netz, der Rucksack hat Abstand zum Rücken. Sehr gute Belüftung, aber Schwerpunkt weiter hinten. Typisch für Tagestouren im Sommer.',
  },
  {
    begriff: 'Kontaktrücken',
    modul: 'rucksaecke',
    text: 'Gepolsterter Rücken, der direkt am Körper anliegt. Körpernah und stabil, gut für schwere Lasten, aber wärmer am Rücken.',
  },
  {
    begriff: 'Komfort, Limit, Extrem',
    formen: ['Komfortwert', 'Limitwert', 'Extremwert'],
    modul: 'schlafsaecke',
    text: 'Temperaturangaben beim Schlafsack. Komfort: Eine Standardfrau friert entspannt liegend nicht. Limit: Ein Standardmann schläft zusammengerollt gerade noch ohne zu frieren. Extrem: Notfallwert, nie zum Planen.',
  },
  {
    begriff: 'Quilt',
    modul: 'schlafsaecke',
    text: 'Schlafsack ohne Rückenteil, meist ohne Kapuze, der mit Riemen an der Isomatte befestigt wird. Spart Gewicht, die Wärme von unten kommt allein von der Matte.',
  },
  {
    begriff: 'Hüttenschlafsack',
    formen: ['Hüttenschlafsack', 'Inlett'],
    modul: 'schlafsaecke',
    lektion: 'huettenschlafsack',
    text: 'Auch Inlett genannt: dünner Stoffschlafsack ohne Füllung, zum Beispiel aus Baumwolle, ägyptischer Baumwolle oder Seide. Hält den Schlafsack sauber und ist auf Alpenvereinshütten Pflicht.',
  },
  {
    begriff: 'R-Wert',
    modul: 'schlafmatten',
    text: 'Gibt an, wie gut eine Matte gegen Kälte vom Boden isoliert. Je höher, desto wärmer. Dank des Prüfstandards ASTM F3340 sind die Werte verschiedener Marken vergleichbar.',
  },
  {
    begriff: 'Selbstaufblasende Matte',
    formen: ['Selbstaufblasende Matte', 'selbstaufblasende Matte', 'Selbstaufblasende Matten', 'selbstaufblasenden Matte'],
    modul: 'schlafmatten',
    text: 'Offenzelliger Schaum in einer luftdichten Hülle, der sich beim Öffnen des Ventils selbst mit Luft füllt. Guter Komfort, aber schwerer und größer als eine Luftmatte.',
  },
  {
    begriff: 'Luftmatte',
    modul: 'schlafmatten',
    text: 'Matte mit Luftkammern, oft mit Isolationsfüllung oder Reflexionsfolie. Sehr klein und leicht, aber empfindlich gegen spitze Steine und Dornen.',
  },
  {
    begriff: 'Schraubkartusche',
    modul: 'kocher',
    text: 'Gaskartusche mit Ventil, auf die der Gaskocher geschraubt wird. Sie lässt sich nach dem Kochen wieder abschrauben.',
  },
  {
    begriff: 'Wintergas',
    modul: 'kocher',
    text: 'Gasmischung mit mehr Propan oder Isobutan. Reines Butan liefert schon um den Gefrierpunkt kaum noch Druck.',
  },
  {
    begriff: 'Piezozünder',
    modul: 'kocher',
    text: 'Knopf am Brenner: Ein Kristall wird zusammengepresst und erzeugt einen Funken, der das Gas entzündet. Trotzdem immer ein Feuerzeug als Reserve einpacken.',
  },
  {
    begriff: 'Spirituskocher',
    modul: 'kocher',
    text: 'Kocher für Brennspiritus, meist ohne bewegliche Teile. Sehr robust und einfach, aber langsamer und die Flamme ist schwer zu regulieren.',
  },
  {
    begriff: 'Mehrstoffkocher',
    modul: 'kocher',
    text: 'Kocher für flüssigen Brennstoff wie Benzin aus einer Flasche mit Pumpe. Leistungsstark auch bei Kälte und in der Höhe, aber schwerer und teurer.',
  },
  {
    begriff: 'Lenkerrolle',
    modul: 'radtaschen',
    text: 'Rolle quer vor dem Lenker für leichtes, sperriges Gepäck wie Schlafsack, Isomatte oder Zelt.',
  },
  {
    begriff: 'Rahmentasche',
    modul: 'radtaschen',
    text: 'Tasche im Rahmendreieck, tief und mittig am Rad, der beste Platz für schwere Sachen. Halbe Rahmentaschen lassen Platz für Trinkflaschen.',
  },
  {
    begriff: 'Satteltasche',
    modul: 'radtaschen',
    text: 'Große Tasche hinter dem Sattel für Kleidung und leichtere Sachen. Braucht genug Platz zum Hinterrad und passt an Variostützen oft nicht.',
  },
  {
    begriff: 'Variostütze',
    modul: 'radtaschen',
    text: 'Absenkbare Sattelstütze. Viele Satteltaschen passen daran nicht oder nur eingeschränkt, das vorher prüfen.',
  },
  {
    begriff: 'Lowrider',
    modul: 'radtaschen',
    text: 'Vorderer Gepäckträger für Packtaschen. Mit Lowrider-Taschen vorn verteilt sich das Gewicht besser und das Hinterrad wird entlastet.',
  },
];
