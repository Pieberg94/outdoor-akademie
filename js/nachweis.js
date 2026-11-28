// Prüfcode für Schulungsnachweise.
//
// Der Code wird aus Name, Modul, Datum und Ergebnis berechnet. Ändert jemand
// eine dieser Angaben nachträglich (z. B. auf einem Screenshot), passt der Code
// nicht mehr. Wichtig: Weil die App komplett im Browser läuft, ist das ein
// einfacher Schutz gegen versehentlich oder schnell veränderte Nachweise,
// aber keine fälschungssichere Prüfung. Dafür bräuchte es einen Server (Stufe 2).

const SALZ = 'outdoor-akademie|nachweis|2026';
const ZEICHEN = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // ohne 0/O und 1/I zum besseren Ablesen

export function normalisiereName(name) {
  return String(name).trim().replace(/\s+/g, ' ').toLowerCase();
}

export function normalisiereCode(code) {
  return String(code).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export async function pruefcode(name, modulId, datum, prozent) {
  const text = [SALZ, normalisiereName(name), modulId, datum, String(prozent)].join('|');
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  let wert = 0;
  let bits = 0;
  let code = '';
  for (const byte of hash) {
    wert = ((wert << 8) | byte) & 0xfffff;
    bits += 8;
    while (bits >= 5 && code.length < 8) {
      bits -= 5;
      code += ZEICHEN[(wert >> bits) & 31];
    }
    if (code.length >= 8) break;
  }
  return `${code.slice(0, 4)}-${code.slice(4)}`;
}
