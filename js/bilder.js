// Grafiken für die Lektionen. Einbinden im Lektionstext mit:  [bild: name]
// Die Farben kommen aus css/style.css (Klassen unter .grafik), damit sie
// im hellen und dunklen Modus passen.

const bilder = {
  'rucksack-teile': {
    titel: 'Die Teile eines Trekkingrucksacks, Ansicht von der Rückenseite',
    legende: ['Deckeltasche', 'Lastkontrollriemen', 'Rückenlängenverstellung', 'Schulterträger', 'Brustgurt', 'Hüftgurt'],
    svg: `
<svg viewBox="0 0 360 360" role="img" aria-label="Rucksack von der Rückenseite mit nummerierten Teilen: 1 Deckeltasche, 2 Lastkontrollriemen, 3 Rückenlängenverstellung, 4 Schulterträger, 5 Brustgurt, 6 Hüftgurt">
  <rect class="polster" x="128" y="22" width="104" height="42" rx="16"/>
  <rect class="koerper" x="118" y="48" width="124" height="282" rx="24"/>

  <rect class="detail" x="166" y="66" width="28" height="56" rx="5"/>
  <path class="detail-linie" d="M171 78h18M171 90h18M171 102h18M171 114h18"/>

  <path class="gurt-rand" d="M170 110 C150 120 138 144 138 178 L138 246"/>
  <path class="gurt-rand" d="M190 110 C210 120 222 144 222 178 L222 246"/>
  <path class="gurt-innen" d="M170 110 C150 120 138 144 138 178 L138 246"/>
  <path class="gurt-innen" d="M190 110 C210 120 222 144 222 178 L222 246"/>
  <path class="riemen" d="M138 252 L128 290 M222 252 L232 290"/>

  <path class="riemen-akzent" d="M128 58 L148 130 M232 58 L212 130"/>

  <path class="riemen" d="M142 170 H218"/>
  <rect class="schnalle" x="172" y="163" width="16" height="14" rx="3"/>

  <path class="polster" d="M120 280 Q80 284 50 300 L50 336 Q82 342 120 336 Z"/>
  <path class="polster" d="M240 280 Q280 284 310 300 L310 336 Q278 342 240 336 Z"/>
  <rect class="polster" x="116" y="282" width="128" height="52" rx="10"/>

  <path class="fuehrung" d="M114 94 L137 94"/>
  <path class="fuehrung" d="M180 122 L180 133"/>
  <path class="fuehrung" d="M180 177 L180 190"/>
  <path class="fuehrung" d="M234 212 L250 212"/>

  <g class="nummer"><circle cx="180" cy="36" r="11"/><text x="180" y="40">1</text></g>
  <g class="nummer"><circle cx="103" cy="94" r="11"/><text x="103" y="98">2</text></g>
  <g class="nummer"><circle cx="180" cy="144" r="11"/><text x="180" y="148">3</text></g>
  <g class="nummer"><circle cx="261" cy="212" r="11"/><text x="261" y="216">4</text></g>
  <g class="nummer"><circle cx="180" cy="201" r="11"/><text x="180" y="205">5</text></g>
  <g class="nummer"><circle cx="82" cy="318" r="11"/><text x="82" y="322">6</text></g>
</svg>`,
  },

  'schuh-kategorien': {
    titel: 'Schuhkategorien A bis D im Profil (vereinfacht). A/B und B/C liegen jeweils dazwischen.',
    svg: `
<svg class="mittel" viewBox="0 0 360 334" role="img" aria-label="Vier Wanderschuhe im Profil: A Halbschuh mit flexibler Sohle, B knöchelhoch mit stabiler Sohle, C hoch und steif mit Fersenkante für Steigeisen, D sehr hoch und bocksteif mit Kanten vorn und hinten">
  <g>
    <path class="koerper" d="M16 96 H158 Q170 96 170 101 Q170 106 158 106 H24 Q16 106 16 101 Z"/>
    <path class="polster" d="M22 96 L21 68 Q22 60 32 60 L58 61 Q72 63 88 72 L132 84 Q160 88 166 96 Z"/>
    <path class="schnuerung" d="M58 65 L86 76"/>
    <g class="nummer"><circle cx="158" cy="24" r="14"/><text class="buchstabe" x="158" y="29">A</text></g>
    <text class="beschriftung" x="92" y="134">Halbschuh</text>
    <text class="beschriftung duenn" x="92" y="151">flexible Sohle</text>
  </g>
  <g transform="translate(180 0)">
    <path class="koerper" d="M16 96 H158 Q170 96 170 102 Q170 108 158 108 H24 Q16 108 16 102 Z"/>
    <path class="polster" d="M22 96 L19 42 Q20 34 30 34 L56 35 Q60 52 76 64 L130 82 Q160 88 166 96 Z"/>
    <path class="schnuerung" d="M55 40 Q59 55 75 68"/>
    <g class="nummer"><circle cx="158" cy="24" r="14"/><text class="buchstabe" x="158" y="29">B</text></g>
    <text class="beschriftung" x="92" y="134">knöchelhoch</text>
    <text class="beschriftung duenn" x="92" y="151">stabile Sohle</text>
  </g>
  <g transform="translate(0 168)">
    <path class="koerper" d="M16 96 H158 Q170 96 170 103 Q170 110 158 110 H24 Q16 110 16 103 Z"/>
    <path class="polster" d="M22 96 L17 32 Q18 24 28 24 L54 25 Q58 46 74 60 L130 81 Q160 88 166 96 Z"/>
    <path class="rand-gummi" d="M21 96 L21 88 Q90 88 148 88 Q164 90 166 96 Z"/>
    <path class="schnuerung" d="M53 30 Q57 49 73 64"/>
    <rect class="kante" x="8" y="94" width="12" height="6" rx="1.5"/>
    <g class="nummer"><circle cx="158" cy="24" r="14"/><text class="buchstabe" x="158" y="29">C</text></g>
    <text class="beschriftung" x="92" y="134">hoch, steif</text>
    <text class="beschriftung duenn" x="92" y="151">Fersenkante für Steigeisen</text>
  </g>
  <g transform="translate(180 168)">
    <path class="koerper" d="M16 96 H158 Q170 96 170 104.5 Q170 113 158 113 H24 Q16 113 16 104.5 Z"/>
    <path class="polster" d="M22 96 L15 22 Q16 14 26 14 L52 15 Q56 40 72 56 L130 80 Q160 88 166 96 Z"/>
    <path class="rand-gummi" d="M21 96 L21 86 Q90 86 148 86 Q164 88 166 96 Z"/>
    <path class="schnuerung" d="M51 20 Q55 43 71 60"/>
    <rect class="kante" x="8" y="94" width="12" height="6" rx="1.5"/>
    <rect class="kante" x="166" y="94" width="10" height="6" rx="1.5"/>
    <g class="nummer"><circle cx="158" cy="24" r="14" transform="translate(-6 0)"/><text class="buchstabe" x="152" y="29">D</text></g>
    <text class="beschriftung" x="92" y="134">sehr hoch, bocksteif</text>
    <text class="beschriftung duenn" x="92" y="151">Kanten vorn und hinten</text>
  </g>
</svg>`,
  },

  einlegesohle: {
    titel: 'Einlegesohle als Maß: Kunde steht mit Socke auf der herausgenommenen Sohle (Ansicht von oben)',
    svg: `
<svg class="mittel" viewBox="0 0 360 244" role="img" aria-label="Drei Füße auf der Einlegesohle: passt mit einer Daumenbreite Platz vorn, zu schmal weil der Fuß seitlich übersteht, zu kurz weil die Zehen am Rand sind">
  <g>
    <path class="koerper" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <path class="fuss" d="M60 28 C83 28 91 51 89 75 C87 101 80 122 80 150 C80 171 71 181 60 181 C49 181 40 171 40 150 C40 122 33 101 31 75 C29 51 37 28 60 28 Z"/>
    <path class="sohlen-umriss" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <path class="mass" d="M60 12 V26"/>
    <text class="beschriftung ok" x="60" y="214">✓ passt</text>
    <text class="beschriftung duenn" x="60" y="232">Daumenbreite frei</text>
  </g>
  <g transform="translate(120 0)">
    <path class="koerper" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <path class="fuss" d="M60 26 C94 26 108 52 106 78 C104 104 92 124 90 152 C89 173 76 183 60 183 C44 183 31 173 30 152 C28 124 16 104 14 78 C12 52 26 26 60 26 Z"/>
    <path class="sohlen-umriss" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <text class="beschriftung falsch" x="60" y="214">✗ zu schmal</text>
    <text class="beschriftung duenn" x="60" y="232">Fuß steht seitlich über</text>
  </g>
  <g transform="translate(240 0)">
    <path class="koerper" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <path class="fuss" d="M60 6 C84 6 92 32 90 60 C88 92 81 118 81 148 C81 172 72 184 60 184 C48 184 39 172 39 148 C39 118 32 92 30 60 C28 32 36 6 60 6 Z"/>
    <path class="sohlen-umriss" d="M60 10 C88 10 98 40 96 70 C94 100 86 120 86 150 C86 175 76 188 60 188 C44 188 34 175 34 150 C34 120 26 100 24 70 C22 40 32 10 60 10 Z"/>
    <text class="beschriftung falsch" x="60" y="214">✗ zu kurz</text>
    <text class="beschriftung duenn" x="60" y="232">Zehen am Rand</text>
  </g>
</svg>`,
  },

  'leisten-breite': {
    titel: 'Grobe Einordnung der Leistenbreite. Einzelne Modelle können abweichen.',
    svg: `
<svg class="mittel" viewBox="0 0 360 256" role="img" aria-label="Leistenbreite der Marken: La Sportiva schmal; Lowa, Scarpa und Hanwag mittel bis schmal; Hanwag Wide breiter, aber nicht so breit wie Meindl Comfort Fit; Meindl breit; Meindl Comfort Fit extra breit">
  <path class="hilfslinie" d="M130 12 V222 M195 12 V222 M260 12 V222 M325 12 V222"/>

  <text class="beschriftung links" x="6" y="31">La Sportiva</text>
  <rect class="balken-marke" x="112" y="18" width="38" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="61">Lowa</text>
  <rect class="balken-marke" x="118" y="48" width="92" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="91">Scarpa</text>
  <rect class="balken-marke" x="118" y="78" width="92" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="121">Hanwag</text>
  <rect class="balken-marke" x="118" y="108" width="92" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="151">Hanwag Wide</text>
  <rect class="balken-marke breit" x="205" y="138" width="62" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="181">Meindl</text>
  <rect class="balken-marke" x="240" y="168" width="40" height="16" rx="8"/>

  <text class="beschriftung links" x="6" y="211">Meindl Comfort Fit</text>
  <rect class="balken-marke extra" x="302" y="198" width="44" height="16" rx="8"/>

  <path class="achse" d="M112 226 H348"/>
  <text class="beschriftung duenn" x="130" y="246">schmal</text>
  <text class="beschriftung duenn" x="195" y="246">mittel</text>
  <text class="beschriftung duenn" x="260" y="246">breit</text>
  <text class="beschriftung duenn" x="322" y="246">extra breit</text>
</svg>`,
  },

  steigeisen: {
    titel: 'Steigeisen-Bindungen im Vergleich (vereinfacht). Rot: Bindung, Orange am Schuh: Kanten.',
    svg: `
<svg class="mittel" viewBox="0 0 360 346" role="img" aria-label="Drei Steigeisen-Bindungen: Riemenbindung mit Körbchen vorn und hinten für Schuhe ohne Kanten, halbautomatisch mit Körbchen vorn und Kipphebel an der Fersenkante, automatisch mit Drahtbügel an der Zehenkante und Kipphebel an der Fersenkante">
  <g transform="translate(4 -22)">
    <path class="polster" d="M16 92 L13 40 Q14 33 21 33 L38 34 Q41 51 52 61 L90 79 Q108 84 110 92 Z"/>
    <rect class="koerper" x="12" y="92" width="100" height="9" rx="4"/>
    <path class="eisen" d="M14 106 H106"/>
    <path class="eisen-zacken" d="M20 106 l3 9 l3 -9 M40 106 l3 9 l3 -9 M62 106 l3 9 l3 -9 M84 106 l3 9 l3 -9 M100 106 l3 9 l3 -9 M106 104 l10 2 l-10 3"/>
    <path class="bindung" d="M94 104 Q95 83 110 87 Q116 91 113 104"/>
    <path class="bindung" d="M15 104 Q7 88 21 84"/>
    <path class="bindung-riemen" d="M21 84 Q40 62 58 65 Q80 70 100 86"/>
    <text class="beschriftung links" x="134" y="62">Riemenbindung</text>
    <text class="beschriftung links duenn" x="134" y="82">Körbchen vorn und hinten</text>
    <text class="beschriftung links duenn" x="134" y="100">für Schuhe ohne Kanten</text>
  </g>
  <g transform="translate(4 98)">
    <path class="polster" d="M16 92 L13 40 Q14 33 21 33 L38 34 Q41 51 52 61 L90 79 Q108 84 110 92 Z"/>
    <rect class="koerper" x="12" y="92" width="100" height="9" rx="4"/>
    <rect class="kante" x="5" y="90" width="10" height="5" rx="1.5"/>
    <path class="eisen" d="M14 106 H106"/>
    <path class="eisen-zacken" d="M20 106 l3 9 l3 -9 M40 106 l3 9 l3 -9 M62 106 l3 9 l3 -9 M84 106 l3 9 l3 -9 M100 106 l3 9 l3 -9 M106 104 l10 2 l-10 3"/>
    <path class="bindung" d="M94 104 Q95 83 110 87 Q116 91 113 104"/>
    <path class="bindung-riemen" d="M100 86 Q80 70 56 64 Q36 62 20 72"/>
    <path class="bindung" d="M8 106 V96 Q8 89 15 89"/>
    <path class="bindung" d="M8 98 L2 82"/>
    <text class="beschriftung links" x="134" y="62">Halbautomatisch</text>
    <text class="beschriftung links duenn" x="134" y="82">Körbchen vorn, Kipphebel hinten</text>
    <text class="beschriftung links duenn" x="134" y="100">braucht eine Fersenkante</text>
  </g>
  <g transform="translate(4 218)">
    <path class="polster" d="M16 92 L13 40 Q14 33 21 33 L38 34 Q41 51 52 61 L90 79 Q108 84 110 92 Z"/>
    <rect class="koerper" x="12" y="92" width="100" height="9" rx="4"/>
    <rect class="kante" x="5" y="90" width="10" height="5" rx="1.5"/>
    <rect class="kante" x="109" y="90" width="9" height="5" rx="1.5"/>
    <path class="eisen" d="M14 106 H106"/>
    <path class="eisen-zacken" d="M20 106 l3 9 l3 -9 M40 106 l3 9 l3 -9 M62 106 l3 9 l3 -9 M84 106 l3 9 l3 -9 M100 106 l3 9 l3 -9 M106 104 l10 2 l-10 3"/>
    <path class="bindung" d="M104 106 L104 96 Q106 86 116 90"/>
    <path class="bindung" d="M8 106 V96 Q8 89 15 89"/>
    <path class="bindung" d="M8 98 L2 82"/>
    <text class="beschriftung links" x="134" y="62">Automatisch</text>
    <text class="beschriftung links duenn" x="134" y="82">Drahtbügel vorn, Kipphebel hinten</text>
    <text class="beschriftung links duenn" x="134" y="100">braucht Kanten vorn und hinten</text>
  </g>
</svg>`,
  },

  'gas-kaelte': {
    titel: 'Bis zu welcher Temperatur die Gase noch verdampfen (Siedepunkt). Je weiter rechts der Balken beginnt, desto früher schwächelt das Gas bei Kälte.',
    svg: `
<svg class="mittel" viewBox="0 0 360 172" role="img" aria-label="Butan verdampft nur bis etwa minus 0,5 Grad, Isobutan bis etwa minus 12 Grad, Propan bis etwa minus 42 Grad">
  <path class="hilfslinie" d="M131.8 12 V138 M219.1 12 V138 M306.4 12 V138"/>
  <text class="beschriftung links" x="6" y="30">Butan</text>
  <text class="beschriftung links duenn" x="6" y="46">ca. −0,5 °C</text>
  <rect class="balken-marke extra" x="304" y="22" width="46" height="18" rx="9"/>
  <text class="beschriftung links" x="6" y="76">Isobutan</text>
  <text class="beschriftung links duenn" x="6" y="92">ca. −12 °C</text>
  <rect class="balken-marke breit" x="254" y="68" width="96" height="18" rx="9"/>
  <text class="beschriftung links" x="6" y="122">Propan</text>
  <text class="beschriftung links duenn" x="6" y="138">ca. −42 °C</text>
  <rect class="balken-marke" x="123" y="114" width="227" height="18" rx="9"/>
  <path class="achse" d="M110 146 H350"/>
  <text class="beschriftung duenn" x="131.8" y="164">−40 °C</text>
  <text class="beschriftung duenn" x="219.1" y="164">−20 °C</text>
  <text class="beschriftung duenn" x="306.4" y="164">0 °C</text>
</svg>`,
  },

  'schlafsack-temperatur': {
    titel: 'Beispiel: Schlafsack mit Komfort 5 °C, Limit 0 °C und Extrem −15 °C. Grün: angenehm, Gelb: kühl, Orange: kalt, nur im Notfall, Rot: Lebensgefahr.',
    svg: `
<svg class="mittel" viewBox="0 0 360 132" role="img" aria-label="Temperaturskala eines Schlafsacks: oberhalb des Komfortwerts angenehm, zwischen Komfort und Limit kühl, zwischen Limit und Extrem kalt, unterhalb des Extremwerts lebensgefährlich">
  <rect class="zone-rot" x="20" y="48" width="46" height="26" rx="6"/>
  <rect class="zone-orange" x="62" y="48" width="141" height="26"/>
  <rect class="zone-gelb" x="203" y="48" width="46" height="26"/>
  <rect class="zone-gruen" x="249" y="48" width="91" height="26" rx="6"/>
  <rect class="zone-gruen" x="249" y="48" width="20" height="26"/>
  <path class="markierung" d="M248.6 40 V82 M202.9 40 V82 M65.7 40 V82"/>
  <text class="beschriftung ok" x="248.6" y="18">Komfort</text>
  <text class="beschriftung duenn" x="248.6" y="34">5 °C</text>
  <text class="beschriftung falsch" x="65.7" y="18">Extrem</text>
  <text class="beschriftung duenn" x="65.7" y="34">−15 °C</text>
  <text class="beschriftung" x="202.9" y="100">Limit</text>
  <text class="beschriftung duenn" x="202.9" y="116">0 °C</text>
</svg>`,
  },

  'r-wert-skala': {
    titel: 'Grobe Orientierung: welcher R-Wert für welche Jahreszeit. Wer schnell friert, wählt eher etwas mehr.',
    svg: `
<svg class="mittel" viewBox="0 0 360 112" role="img" aria-label="R-Wert-Skala: Sommer bis etwa 2, drei Jahreszeiten etwa 2 bis 4, Winter ab etwa 4">
  <rect class="zone-gelb" x="20" y="30" width="90" height="30" rx="6"/>
  <rect class="zone-gelb" x="96" y="30" width="14" height="30"/>
  <rect class="zone-gruen" x="110" y="30" width="90" height="30"/>
  <rect class="zone-blau" x="200" y="30" width="135" height="30" rx="6"/>
  <rect class="zone-blau" x="200" y="30" width="14" height="30"/>
  <text class="beschriftung" x="65" y="50">Sommer</text>
  <text class="beschriftung" x="155" y="50">3 Jahreszeiten</text>
  <text class="beschriftung" x="267" y="50">Winter</text>
  <path class="achse" d="M20 70 H335"/>
  <text class="beschriftung duenn" x="20" y="90">0</text>
  <text class="beschriftung duenn" x="65" y="90">1</text>
  <text class="beschriftung duenn" x="110" y="90">2</text>
  <text class="beschriftung duenn" x="155" y="90">3</text>
  <text class="beschriftung duenn" x="200" y="90">4</text>
  <text class="beschriftung duenn" x="245" y="90">5</text>
  <text class="beschriftung duenn" x="290" y="90">6</text>
  <text class="beschriftung duenn" x="335" y="90">7</text>
  <text class="beschriftung duenn" x="178" y="108">R-Wert (je höher, desto wärmer)</text>
</svg>`,
  },

  grammatur: {
    titel: 'Grobe Orientierung: Stoffgewicht (Grammatur) von Merino-Basisschichten und wofür es passt.',
    svg: `
<svg class="mittel" viewBox="0 0 360 112" role="img" aria-label="Grammatur-Skala: etwa 120 bis 160 Gramm pro Quadratmeter für Sommer und schweißtreibende Touren, 160 bis 210 für das ganze Jahr, ab etwa 210 für Winter und Kälte">
  <rect class="zone-gelb" x="51.5" y="30" width="63" height="30" rx="6"/>
  <rect class="zone-gelb" x="100" y="30" width="14.5" height="30"/>
  <rect class="zone-gruen" x="114.5" y="30" width="78.5" height="30"/>
  <rect class="zone-blau" x="193" y="30" width="142" height="30" rx="6"/>
  <rect class="zone-blau" x="193" y="30" width="14" height="30"/>
  <text class="beschriftung" x="83" y="50">Sommer</text>
  <text class="beschriftung" x="154" y="50">Ganzjahr</text>
  <text class="beschriftung" x="264" y="50">Winter</text>
  <path class="achse" d="M20 70 H335"/>
  <text class="beschriftung duenn" x="20" y="90">100</text>
  <text class="beschriftung duenn" x="98.75" y="90">150</text>
  <text class="beschriftung duenn" x="177.5" y="90">200</text>
  <text class="beschriftung duenn" x="256.25" y="90">250</text>
  <text class="beschriftung duenn" x="335" y="90">300</text>
  <text class="beschriftung duenn" x="178" y="108">Gramm pro Quadratmeter (g/m²)</text>
</svg>`,
  },

  steppung: {
    titel: 'Querschnitt durch eine Daunenjacke: durchgesteppt oder mit Kammern',
    svg: `
<svg class="mittel" viewBox="0 0 360 214" role="img" aria-label="Oben durchgesteppt: Außen- und Innenstoff sind an den Nähten zusammengenäht, dort ist kaum Isolation. Unten Kammern mit Stegen: die Füllung ist überall gleich dick.">
  <text class="beschriftung links" x="20" y="20">Durchgesteppt</text>
  <path class="polster" d="M20 80 Q60 34 100 80 Q140 34 180 80 Q220 34 260 80 Q300 34 340 80 Z"/>
  <circle class="punkt-falsch" cx="100" cy="80" r="4.5"/>
  <circle class="punkt-falsch" cx="180" cy="80" r="4.5"/>
  <circle class="punkt-falsch" cx="260" cy="80" r="4.5"/>
  <text class="beschriftung links duenn" x="20" y="100">leichter, aber an den Nähten Kältebrücken</text>
  <g transform="translate(0 110)">
    <text class="beschriftung links" x="20" y="20">Kammern (Box-Wall)</text>
    <path class="polster" d="M20 40 Q60 31 100 40 Q140 31 180 40 Q220 31 260 40 Q300 31 340 40 V80 H20 Z"/>
    <path class="riemen" d="M100 40 V80 M180 40 V80 M260 40 V80" style="stroke-width:2"/>
    <text class="beschriftung links duenn" x="20" y="100">überall gleich dick, wärmer, aber aufwendiger</text>
  </g>
</svg>`,
  },

  bikepacking: {
    titel: 'Bikepacking-Taschen am Rad, Seitenansicht',
    legende: ['Lenkerrolle', 'Oberrohrtasche', 'Rahmentasche', 'Satteltasche', 'Gabeltasche'],
    svg: `
<svg viewBox="0 0 400 250" role="img" aria-label="Fahrrad von der Seite mit nummerierten Taschen: 1 Lenkerrolle, 2 Oberrohrtasche, 3 Rahmentasche, 4 Satteltasche, 5 Gabeltasche">
  <circle class="rad" cx="95" cy="175" r="58"/>
  <circle class="rad" cx="315" cy="175" r="58"/>
  <path class="rahmen" d="M95 175 L195 178 L175 88 Z M175 88 L282 92 L290 118 L195 178 M290 118 L315 175 M175 88 L171 74 M282 92 L288 80 L304 80 Q312 82 310 94 L304 102"/>
  <path class="sattel" d="M150 70 L188 70 Q191 74 184 76 L156 76 Z"/>
  <path class="tasche" d="M184 98 L272 100 L280 116 L204 160 Z"/>
  <path class="tasche" d="M170 77 L120 71 Q103 71 103 81 Q103 91 120 91 L168 93 Z"/>
  <rect class="tasche" x="250" y="79" width="28" height="11" rx="3"/>
  <ellipse class="tasche" cx="320" cy="90" rx="13" ry="17"/>
  <rect class="tasche" x="301" y="131" width="14" height="34" rx="4" transform="rotate(-24 308 148)"/>
  <g class="nummer"><circle cx="344" cy="66" r="11"/><text x="344" y="70">1</text></g>
  <g class="nummer"><circle cx="264" cy="62" r="11"/><text x="264" y="66">2</text></g>
  <g class="nummer"><circle cx="232" cy="124" r="11"/><text x="232" y="128">3</text></g>
  <g class="nummer"><circle cx="126" cy="54" r="11"/><text x="126" y="58">4</text></g>
  <g class="nummer"><circle cx="342" cy="152" r="11"/><text x="342" y="156">5</text></g>
</svg>`,
  },

  'leisten-hallux': {
    titel: 'Leisten von oben (rechter Schuh). Gestrichelt: normaler Leisten, orange: wo der Schuh mehr Platz bietet.',
    svg: `
<svg class="mittel" viewBox="0 0 360 244" role="img" aria-label="Drei Schuhleisten von oben: normal, Hanwag Bunion mit mehr Platz nur am Großzehenballen, Meindl Comfort Fit rundum breiter">
  <g transform="translate(5 0)">
    <path class="koerper" d="M55 10 C80 10 92 35 90 60 C88 85 80 100 80 125 C80 150 70 168 55 168 C40 168 32 150 32 125 C32 100 22 85 20 60 C18 35 30 10 55 10 Z"/>
    <text class="beschriftung" x="55" y="196">normal</text>
  </g>
  <g transform="translate(125 0)">
    <path class="tasche" d="M55 10 C80 10 92 35 90 60 C88 85 80 100 80 125 C80 150 70 168 55 168 C40 168 32 150 32 125 C32 105 12 94 10 70 C8 46 26 10 55 10 Z"/>
    <path class="hilfslinie" d="M55 10 C80 10 92 35 90 60 C88 85 80 100 80 125 C80 150 70 168 55 168 C40 168 32 150 32 125 C32 100 22 85 20 60 C18 35 30 10 55 10 Z" style="stroke-width:1.5"/>
    <text class="beschriftung" x="55" y="196">Hanwag Bunion</text>
    <text class="beschriftung duenn" x="55" y="214">Platz am Ballen</text>
  </g>
  <g transform="translate(245 0)">
    <path class="tasche" d="M55 10 C80 10 92 35 90 60 C88 85 80 100 80 125 C80 150 70 168 55 168 C40 168 32 150 32 125 C32 100 22 85 20 60 C18 35 30 10 55 10 Z" transform="translate(55 0) scale(1.2 1) translate(-55 0)"/>
    <path class="hilfslinie" d="M55 10 C80 10 92 35 90 60 C88 85 80 100 80 125 C80 150 70 168 55 168 C40 168 32 150 32 125 C32 100 22 85 20 60 C18 35 30 10 55 10 Z" style="stroke-width:1.5"/>
    <text class="beschriftung" x="55" y="196">Comfort Fit</text>
    <text class="beschriftung duenn" x="55" y="214">von Meindl</text>
    <text class="beschriftung duenn" x="55" y="232">rundum breiter</text>
  </g>
</svg>`,
  },

  'sohlen-biegung': {
    titel: 'Wie stark sich die Sohle im Vorfuß biegen lässt',
    svg: `
<svg class="mittel" viewBox="0 0 360 204" role="img" aria-label="Sohlenbiegung: Kategorie A biegt sich stark, B mittel, C kaum, D fast gar nicht">
  <text class="beschriftung buchstabe-gross" x="22" y="40">A</text>
  <path class="sohle" d="M56 34 H180 Q240 34 272 6"/>
  <text class="beschriftung links duenn" x="290" y="38">flexibel</text>

  <text class="beschriftung buchstabe-gross" x="22" y="87">B</text>
  <path class="sohle" d="M56 81 H180 Q240 81 272 63"/>
  <text class="beschriftung links duenn" x="290" y="85">mittel</text>

  <text class="beschriftung buchstabe-gross" x="22" y="134">C</text>
  <path class="sohle" d="M56 128 H180 Q240 128 272 119"/>
  <text class="beschriftung links duenn" x="290" y="132">steif</text>

  <text class="beschriftung buchstabe-gross" x="22" y="181">D</text>
  <path class="sohle" d="M56 175 H180 Q240 175 272 172"/>
  <text class="beschriftung links duenn" x="290" y="179">sehr steif</text>

  <text class="beschriftung duenn" x="72" y="196" style="font-size:10px">Ferse</text>
  <text class="beschriftung duenn" x="262" y="196" style="font-size:10px">Spitze</text>
</svg>`,
  },

  beckenkamm: {
    titel: 'Wo der Hüftgurt sitzt: Ansicht von vorn',
    svg: `
<svg class="gross" viewBox="62 66 296 192" role="img" aria-label="Oberkörper von vorn: Die Taille ist zu hoch, das Hüftgelenk zu tief. Der Hüftgurt umschließt den Beckenkamm.">
  <path class="person" d="M70 10 Q66 60 90 108 Q96 120 88 140 Q76 168 80 196 L84 252 L114 252 L120 212 L126 252 L156 252 L160 196 Q164 168 152 140 Q144 120 150 108 Q174 60 170 10 Z"/>
  <rect class="polster" x="72" y="134" width="96" height="30" rx="12" opacity="0.85"/>
  <path class="lifter-ok" d="M82 158 Q88 142 104 139 M158 158 Q152 142 136 139"/>
  <path class="hilfslinie" d="M90 110 H150"/>
  <circle class="punkt-falsch" cx="88" cy="194" r="5"/><circle class="punkt-falsch" cx="152" cy="194" r="5"/>

  <path class="fuehrung" d="M152 110 H184"/>
  <path class="fuehrung" d="M170 149 H184"/>
  <path class="fuehrung" d="M158 194 H184"/>
  <text class="beschriftung falsch" x="190" y="108" text-anchor="start" style="text-anchor:start">✗ Taille</text>
  <text class="beschriftung" x="190" y="124" style="text-anchor:start;font-weight:400">zu hoch, kein Knochen</text>
  <text class="beschriftung ok" x="190" y="147" style="text-anchor:start">✓ Beckenkamm</text>
  <text class="beschriftung" x="190" y="163" style="text-anchor:start;font-weight:400">hier sitzt der Hüftgurt</text>
  <text class="beschriftung falsch" x="190" y="192" style="text-anchor:start">✗ Hüftgelenk</text>
  <text class="beschriftung" x="190" y="208" style="text-anchor:start;font-weight:400">zu tief, stört beim Gehen</text>
</svg>`,
  },

  lastkontrollriemen: {
    titel: 'Verlauf des Lastkontrollriemens, Seitenansicht',
    svg: `
<svg viewBox="0 0 360 230" role="img" aria-label="Drei Seitenansichten: Lastkontrollriemen 30 bis 45 Grad nach oben ist ideal, flach nach hinten ist bei Tagesrucksäcken in Ordnung, nach unten ist falsch">
  <g transform="translate(6 0)">
    <circle class="person" cx="22" cy="24" r="12"/>
    <rect class="person" x="4" y="42" width="38" height="140" rx="16"/>
    <rect class="koerper" x="46" y="12" width="56" height="170" rx="10"/>
    <path class="traeger" d="M16 160 L16 62 Q18 46 34 46"/>
    <path class="hilfslinie" d="M34 46 H104"/>
    <path class="lifter-ok" d="M34 46 L54 28"/>
    <circle class="punkt-ok" cx="34" cy="46" r="3.5"/><circle class="punkt-ok" cx="54" cy="28" r="3.5"/>
    <text class="beschriftung" x="55" y="204">30–45° nach oben</text>
    <text class="beschriftung ok" x="55" y="221">✓ ideal</text>
  </g>
  <g transform="translate(126 0)">
    <circle class="person" cx="22" cy="24" r="12"/>
    <rect class="person" x="4" y="42" width="38" height="140" rx="16"/>
    <rect class="koerper" x="46" y="36" width="56" height="142" rx="10"/>
    <path class="traeger" d="M16 160 L16 62 Q18 46 34 46"/>
    <path class="hilfslinie" d="M34 46 H104"/>
    <path class="lifter-ok" d="M34 46 L56 40"/>
    <circle class="punkt-ok" cx="34" cy="46" r="3.5"/><circle class="punkt-ok" cx="56" cy="40" r="3.5"/>
    <text class="beschriftung" x="55" y="204">flach nach hinten</text>
    <text class="beschriftung ok" x="55" y="221">✓ okay (Tagesrucks.)</text>
  </g>
  <g transform="translate(246 0)">
    <circle class="person" cx="22" cy="24" r="12"/>
    <rect class="person" x="4" y="42" width="38" height="140" rx="16"/>
    <rect class="koerper" x="46" y="58" width="56" height="124" rx="10"/>
    <path class="traeger" d="M16 160 L16 62 Q18 46 34 46"/>
    <path class="hilfslinie" d="M34 46 H104"/>
    <path class="lifter-falsch" d="M34 46 L54 66"/>
    <circle class="punkt-falsch" cx="34" cy="46" r="3.5"/><circle class="punkt-falsch" cx="54" cy="66" r="3.5"/>
    <text class="beschriftung" x="55" y="204">nach unten</text>
    <text class="beschriftung falsch" x="55" y="221">✗ falsch</text>
  </g>
</svg>`,
  },
};

export function bildHtml(name) {
  const b = bilder[name];
  if (!b) return `<p class="leise">[Grafik „${name}“ nicht gefunden]</p>`;
  const legende = b.legende
    ? `<ol class="legende">${b.legende.map((t) => `<li>${t}</li>`).join('')}</ol>`
    : '';
  return `<figure class="grafik">${b.svg}${legende}<figcaption>${b.titel}</figcaption></figure>`;
}
