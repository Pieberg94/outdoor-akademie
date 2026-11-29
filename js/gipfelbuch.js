// Gipfelbuch: Jedes Modul ist ein Gipfel auf einer Wanderkarte.
// Ein bestandenes Quiz heißt: Gipfel erreicht.

import { topoSvg } from './topo.js';

// Name und Höhe der Gipfel (erfunden). Neue Module hier ergänzen,
// sonst bekommt der Gipfel den Modulnamen und 2.000 m.
const GIPFEL = {
  wanderschuhe: ['Schuhspitze', 1840],
  regenjacken: ['Regenkopf', 2050],
  regenhosen: ['Hosenegg', 1720],
  winterjacken: ['Daunenhorn', 2630],
  baselayer: ['Merinokogel', 2210],
  insektenschutz: ['Mückenjoch', 1580],
  rucksaecke: ['Rucksackspitze', 2380],
  schlafsaecke: ['Schlafsackturm', 2470],
  schlafmatten: ['Mattenkamm', 1960],
  kocher: ['Kocherkopf', 2150],
  radtaschen: ['Radlerjoch', 1690],
};

export function gipfelVon(modul) {
  const g = GIPFEL[modul.id];
  return { name: g ? g[0] : modul.titel, hoehe: g ? g[1] : 2000 };
}

export const meter = (n) => `${n.toLocaleString('de-DE')} m`;

// Zeichnet die Karte: Höhenlinien, Wanderweg, Gipfel mit Beschriftung.
export function gipfelkarte(module, staende, esc) {
  const breite = 400;
  const oben = 96;
  const abstand = 122;
  const hoehe = oben + module.length * abstand + 30;

  const start = { x: 200, y: 44 };
  const punkte = module.map((m, i) => ({
    x: (i % 2 === 0 ? 112 : 288) + (((i * 37) % 31) - 15),
    y: oben + i * abstand + 30,
  }));

  const linien = topoSvg({
    breite,
    hoehe,
    seed: 11,
    stufen: 28,
    zelle: 6,
    klasse: 'topo',
    nurPfade: true,
    gipfel: punkte.map((p, i) => ({ x: p.x, y: p.y, s: 40 + ((i * 13) % 22), a: 1.4 + ((i * 7) % 5) / 10 })),
  });

  // Weg: von Punkt zu Punkt geschwungen
  const alle = [start, ...punkte];
  const abschnitt = (a, b) => {
    const dy = b.y - a.y;
    return `M${a.x} ${a.y} C${a.x} ${a.y + dy / 2} ${b.x} ${b.y - dy / 2} ${b.x} ${b.y}`;
  };
  const weg = alle.slice(1).map((p, k) => `<path class="weg" d="${abschnitt(alle[k], p)}"/>`).join('');
  const wegErreicht = alle.slice(1).map((p, k) => (staende[k].bestanden
    ? `<path class="weg erreicht" d="${abschnitt(alle[k], p)}"/>` : '')).join('');

  const gipfelHtml = module.map((m, i) => {
    const s = staende[i];
    const p = punkte[i];
    const g = gipfelVon(m);
    const zustand = s.bestanden ? 'erreicht' : s.gelesen > 0 ? 'begonnen' : 'offen';
    const status = s.bestanden ? '✓ Gipfel erreicht' : s.gelesen > 0 ? `${s.gelesen} von ${s.lektionen} Lektionen` : 'noch nicht begonnen';
    const links = p.x < breite / 2;
    const tx = links ? 24 : -24;
    const anker = links ? 'start' : 'end';
    return `
      <a href="#/modul/${m.id}" class="gipfel ${zustand}" aria-label="${esc(g.name)}, ${meter(g.hoehe)}: ${esc(m.titel)}, ${status}">
        <g transform="translate(${p.x} ${p.y})">
          <circle class="gipfel-flaeche" r="30"/>
          <path class="gipfel-dreieck" d="M0 -15 L14 10 L-14 10 Z"/>
          ${s.bestanden ? '<path class="fahne-stange" d="M0 -15 V-38"/><path class="fahne" d="M0 -38 L17 -33 L0 -27 Z"/>' : ''}
          <text class="gipfel-name" x="${tx}" y="-7" text-anchor="${anker}">${esc(g.name)} · ${meter(g.hoehe)}</text>
          <text class="gipfel-modul" x="${tx}" y="11" text-anchor="${anker}">${m.symbol} ${esc(m.titel)}</text>
          <text class="gipfel-status" x="${tx}" y="28" text-anchor="${anker}">${status}</text>
        </g>
      </a>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${breite} ${hoehe}" role="img" aria-label="Wanderkarte mit ${module.length} Gipfeln, einer pro Modul">
      ${linien}
      ${weg}
      ${wegErreicht}
      <g transform="translate(${start.x} ${start.y})">
        <circle class="start-punkt" r="9"/>
        <text class="gipfel-name" x="16" y="5" text-anchor="start">Start</text>
      </g>
      ${gipfelHtml}
    </svg>`;
}
