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
