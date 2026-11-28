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
