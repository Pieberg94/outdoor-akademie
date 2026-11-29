// Speichert den Lernfortschritt im Browser (localStorage).
// Jedes Gerät hat seinen eigenen Fortschritt. Ein Server ist dafür nicht nötig.

const SCHLUESSEL = 'outdoor-akademie:fortschritt:v1';
export const BESTEHEN_AB = 0.8; // 80 % richtige Antworten
export const FREISCHALTEN_AB = 0.75; // Quiz ab 75 % gelesener Lektionen

let stand = laden();

function laden() {
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    return roh ? JSON.parse(roh) : {};
  } catch {
    return {};
  }
}

function sichern() {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(stand));
  } catch {
    // Speichern nicht möglich (z. B. privates Fenster): App läuft trotzdem weiter.
  }
}

function eintrag(modulId) {
  if (!stand[modulId]) stand[modulId] = { gelesen: [], besteQuote: null };
  return stand[modulId];
}

export function alsGelesen(modulId, lektionId) {
  const e = eintrag(modulId);
  if (!e.gelesen.includes(lektionId)) {
    e.gelesen.push(lektionId);
    sichern();
  }
}

// Heutiges Datum als JJJJ-MM-TT in Ortszeit
const heute = () => new Date().toLocaleDateString('sv-SE');

export function quizErgebnis(modulId, quote) {
  const e = eintrag(modulId);
  if (e.besteQuote == null || quote > e.besteQuote) e.besteQuote = quote;
  if (quote >= BESTEHEN_AB && !e.bestandenAm) e.bestandenAm = heute();
  sichern();
}

// Daten für den Schulungsnachweis, oder null, wenn das Quiz nicht bestanden ist.
export function nachweisDaten(modul) {
  const s = modulStand(modul);
  if (!s.bestanden) return null;
  const e = eintrag(modul.id);
  if (!e.bestandenAm) {
    // Quiz wurde vor Einführung der Nachweise bestanden: Datum jetzt festhalten
    e.bestandenAm = heute();
    sichern();
  }
  return {
    datum: e.bestandenAm,
    prozent: Math.round(e.besteQuote * 100),
    gelesen: s.gelesen,
    lektionen: s.lektionen,
  };
}

// Datum, an dem das Quiz eines Moduls zuerst bestanden wurde (JJJJ-MM-TT) oder null
export function bestandenAm(modulId) {
  return stand[modulId]?.bestandenAm ?? null;
}

// Gesprächstraining: bestes Ergebnis je Gespräch (0 bis 1)
export function gespraechErgebnis(id, quote) {
  if (!stand.gespraeche) stand.gespraeche = {};
  const bisher = stand.gespraeche[id];
  if (bisher == null || quote > bisher) stand.gespraeche[id] = quote;
  sichern();
}

export function gespraechBestwert(id) {
  return stand.gespraeche?.[id] ?? null;
}

// Name für den Nachweis (nur auf diesem Gerät gespeichert)
const NAME_SCHLUESSEL = 'outdoor-akademie:name';

export function name() {
  try {
    return localStorage.getItem(NAME_SCHLUESSEL) || '';
  } catch {
    return '';
  }
}

export function setzeName(neu) {
  try {
    localStorage.setItem(NAME_SCHLUESSEL, String(neu).trim().replace(/\s+/g, ' '));
  } catch {
    // nicht speicherbar
  }
}

export function modulStand(modul) {
  const e = stand[modul.id] || { gelesen: [], besteQuote: null };
  const gelesen = modul.lektionen.filter((l) => e.gelesen.includes(l.id)).length;
  const bestanden = e.besteQuote != null && e.besteQuote >= BESTEHEN_AB;
  const benoetigt = Math.ceil(modul.lektionen.length * FREISCHALTEN_AB);
  return {
    gelesen,
    benoetigt,
    quizFrei: gelesen >= benoetigt,
    lektionen: modul.lektionen.length,
    besteQuote: e.besteQuote,
    bestanden,
    anteil: (gelesen + (bestanden ? 1 : 0)) / (modul.lektionen.length + 1),
    istGelesen: (lektionId) => e.gelesen.includes(lektionId),
  };
}

export function zuruecksetzen() {
  stand = {};
  sichern();
}
