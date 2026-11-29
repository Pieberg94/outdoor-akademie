// Erzeugt Höhenlinien wie auf einer topografischen Karte.
//
// So funktioniert es:
// 1. Ein Geländemodell entsteht aus mehreren Schichten „Rauschen“ (sanfte Hügel,
//    dazu feinere Details) plus ein paar ausgeprägten Gipfeln.
// 2. Für jede Höhenstufe sucht der Marching-Squares-Algorithmus die Linie,
//    an der das Gelände genau diese Höhe hat.
// 3. Die Linienstücke werden verbunden und geglättet. Jede fünfte Linie ist
//    eine kräftigere Zählhöhenlinie, wie auf Wanderkarten.
// Mit gleichem „seed“ entsteht immer dieselbe Karte.

function zufall(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rauschen(seed) {
  const r = zufall(seed);
  const N = 64;
  const gitter = Array.from({ length: N * N }, r);
  const wert = (x, y) => gitter[(((y % N) + N) % N) * N + (((x % N) + N) % N)];
  const glatt = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = glatt(x - x0);
    const fy = glatt(y - y0);
    const a = wert(x0, y0);
    const b = wert(x0 + 1, y0);
    const c = wert(x0, y0 + 1);
    const d = wert(x0 + 1, y0 + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

// Kanten einer Zelle: T(oben), R(echts), B(unten), L(inks)
const FAELLE = {
  1: [['L', 'B']], 2: [['B', 'R']], 3: [['L', 'R']], 4: [['T', 'R']],
  6: [['T', 'B']], 7: [['T', 'L']], 8: [['T', 'L']], 9: [['T', 'B']],
  11: [['T', 'R']], 12: [['L', 'R']], 13: [['R', 'B']], 14: [['L', 'B']],
};

function marchingSquares(feld, spalten, zeilen, zelle, stufe) {
  const segmente = [];
  const t = (p, q) => (stufe - p) / (q - p);
  for (let j = 0; j < zeilen - 1; j++) {
    for (let i = 0; i < spalten - 1; i++) {
      const a = feld[j * spalten + i];
      const b = feld[j * spalten + i + 1];
      const c = feld[(j + 1) * spalten + i + 1];
      const d = feld[(j + 1) * spalten + i];
      const fall = (a >= stufe ? 8 : 0) | (b >= stufe ? 4 : 0) | (c >= stufe ? 2 : 0) | (d >= stufe ? 1 : 0);
      if (fall === 0 || fall === 15) continue;
      const x0 = i * zelle;
      const y0 = j * zelle;
      const punkt = {
        T: () => [x0 + zelle * t(a, b), y0],
        R: () => [x0 + zelle, y0 + zelle * t(b, c)],
        B: () => [x0 + zelle * t(d, c), y0 + zelle],
        L: () => [x0, y0 + zelle * t(a, d)],
      };
      let paare = FAELLE[fall];
      if (fall === 5 || fall === 10) {
        const mitteHoch = (a + b + c + d) / 4 >= stufe;
        if (fall === 5) paare = mitteHoch ? [['T', 'L'], ['R', 'B']] : [['T', 'R'], ['L', 'B']];
        else paare = mitteHoch ? [['T', 'R'], ['L', 'B']] : [['T', 'L'], ['R', 'B']];
      }
      for (const [e1, e2] of paare) segmente.push([punkt[e1](), punkt[e2]()]);
    }
  }
  return segmente;
}

function verbinde(segmente) {
  const schluessel = (p) => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
  const index = new Map();
  segmente.forEach((s, n) => {
    for (const ende of [0, 1]) {
      const k = schluessel(s[ende]);
      if (!index.has(k)) index.set(k, []);
      index.get(k).push(n);
    }
  });
  const benutzt = new Uint8Array(segmente.length);
  const naechster = (p) => {
    for (const n of index.get(schluessel(p)) || []) {
      if (benutzt[n]) continue;
      benutzt[n] = 1;
      const s = segmente[n];
      return schluessel(s[0]) === schluessel(p) ? s[1] : s[0];
    }
    return null;
  };
  const linien = [];
  segmente.forEach((s, n) => {
    if (benutzt[n]) return;
    benutzt[n] = 1;
    const linie = [s[0], s[1]];
    let p;
    while ((p = naechster(linie[linie.length - 1]))) linie.push(p);
    while ((p = naechster(linie[0]))) linie.unshift(p);
    linien.push(linie);
  });
  return linien;
}

function glaetten(linie) {
  const punkte = [linie[0]];
  for (const p of linie) {
    const q = punkte[punkte.length - 1];
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= 5) punkte.push(p);
  }
  if (punkte.length < 3) return '';
  const r = (v) => Math.round(v * 10) / 10;
  let d = `M${r(punkte[0][0])} ${r(punkte[0][1])}`;
  for (let n = 1; n < punkte.length - 1; n++) {
    const [x, y] = punkte[n];
    const [nx, ny] = punkte[n + 1];
    d += `Q${r(x)} ${r(y)} ${r((x + nx) / 2)} ${r((y + ny) / 2)}`;
  }
  const letzter = punkte[punkte.length - 1];
  return `${d}L${r(letzter[0])} ${r(letzter[1])}`;
}

const zwischenspeicher = new Map();

// Optionen:
//   gipfel:   eigene Gipfel [{ x, y, s (Breite), a (Höhe) }], z. B. für die Gipfelbuch-Karte
//   nurPfade: true liefert nur <g class="..."> mit den Linien, zum Einbetten in ein anderes SVG
export function topoSvg({
  breite = 1200, hoehe = 800, seed = 7, stufen = 22, zelle = 10, klasse = 'topo', gipfel: eigeneGipfel = null, nurPfade = false,
} = {}) {
  const schluessel = [breite, hoehe, seed, stufen, zelle, klasse, nurPfade, JSON.stringify(eigeneGipfel)].join('|');
  if (zwischenspeicher.has(schluessel)) return zwischenspeicher.get(schluessel);

  const n = rauschen(seed);
  const r = zufall(seed * 31 + 1);
  const zufallsGipfel = Array.from({ length: eigeneGipfel ? 3 : 4 }, () => ({
    x: r() * breite,
    y: r() * hoehe,
    s: (0.08 + r() * 0.14) * Math.max(breite, hoehe) * (eigeneGipfel ? 0.5 : 1),
    a: (0.6 + r() * 0.9) * (eigeneGipfel ? 0.5 : 1),
  }));
  const gipfel = eigeneGipfel ? [...eigeneGipfel, ...zufallsGipfel] : zufallsGipfel;
  const hoeheBei = (x, y) => {
    let h = n(x / 300, y / 300) + 0.5 * n(x / 140 + 17, y / 140 + 5) + 0.22 * n(x / 60 + 3, y / 60 + 29);
    for (const g of gipfel) {
      const dx = x - g.x;
      const dy = y - g.y;
      h += g.a * Math.exp(-(dx * dx + dy * dy) / (2 * g.s * g.s));
    }
    return h;
  };

  const spalten = Math.ceil(breite / zelle) + 1;
  const zeilen = Math.ceil(hoehe / zelle) + 1;
  const feld = new Float32Array(spalten * zeilen);
  let min = Infinity;
  let max = -Infinity;
  for (let j = 0; j < zeilen; j++) {
    for (let i = 0; i < spalten; i++) {
      const v = hoeheBei(i * zelle, j * zelle);
      feld[j * spalten + i] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }

  const pfade = [];
  for (let k = 1; k < stufen; k++) {
    const stufe = min + ((max - min) * k) / stufen;
    const d = verbinde(marchingSquares(feld, spalten, zeilen, zelle, stufe))
      .filter((l) => l.length > 4)
      .map(glaetten)
      .join('');
    if (d) pfade.push(`<path${k % 5 === 0 ? ' class="index"' : ''} d="${d}"/>`);
  }

  const svg = nurPfade
    ? `<g class="${klasse}" aria-hidden="true">${pfade.join('')}</g>`
    : `<svg class="${klasse}" viewBox="0 0 ${breite} ${hoehe}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${pfade.join('')}</svg>`;
  zwischenspeicher.set(schluessel, svg);
  return svg;
}
