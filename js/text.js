// Wandelt den einfachen Lektionstext in HTML um.
//
// Erlaubt sind (immer mit einer Leerzeile zwischen den Blöcken):
//   ## Überschrift
//   - Aufzählung
//   1. Nummerierte Liste
//   | Tabelle | mit | Spalten |
//   > Tipp: ...   > Merke: ...   > Achtung: ...   > Praxis: ...
//   **fett**
//   [bild: name]              Grafik aus js/bilder.js
//   ::: vergleich             Vergleichskarten nebeneinander:
//   ### Titel                   neue Karte
//   Beschreibung                normaler Text
//   + Vorteil                   grüner Haken
//   - Nachteil                  rotes Kreuz
//   Typisch: ...                Zeile unten in der Karte
//   :::                       Ende des Vergleichs

import { bildHtml } from './bilder.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function inline(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function tabelle(zeilen) {
  const reihen = zeilen
    .filter((z) => !/^\|[\s:|-]+\|$/.test(z)) // Trennzeile |---|---| überspringen
    .map((z) => z.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  const [kopf, ...rest] = reihen;
  return `<div class="tabelle-rahmen"><table>
    <thead><tr>${kopf.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>
    <tbody>${rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

function hinweis(zeilen) {
  const inhalt = zeilen.map((z) => z.replace(/^>\s?/, '')).join(' ');
  const treffer = inhalt.match(/^(Tipp|Merke|Achtung|Praxis):\s*/);
  const art = treffer ? treffer[1] : 'Merke';
  const rest = treffer ? inhalt.slice(treffer[0].length) : inhalt;
  return `<aside class="hinweis ${art.toLowerCase()}"><strong>${art}</strong><p>${inline(rest)}</p></aside>`;
}

function vergleich(inhalt) {
  const karten = [];
  for (const zeile of inhalt.split('\n').map((s) => s.trim()).filter(Boolean)) {
    if (zeile.startsWith('### ')) {
      karten.push({ titel: zeile.slice(4), text: [], pro: [], contra: [], typisch: '' });
      continue;
    }
    const k = karten[karten.length - 1];
    if (!k) continue;
    if (zeile.startsWith('+ ')) k.pro.push(zeile.slice(2));
    else if (zeile.startsWith('- ')) k.contra.push(zeile.slice(2));
    else if (zeile.startsWith('Typisch:')) k.typisch = zeile.replace(/^Typisch:\s*/, '');
    else k.text.push(zeile);
  }
  return `<div class="vergleich">${karten.map((k) => `
    <section class="vergleich-karte">
      <h3>${inline(k.titel)}</h3>
      ${k.text.length ? `<p>${inline(k.text.join(' '))}</p>` : ''}
      <ul>
        ${k.pro.map((p) => `<li class="pro"><span class="sr-only">Vorteil: </span>${inline(p)}</li>`).join('')}
        ${k.contra.map((c) => `<li class="contra"><span class="sr-only">Nachteil: </span>${inline(c)}</li>`).join('')}
      </ul>
      ${k.typisch ? `<p class="typisch">${k.typisch.startsWith('„') ? '' : '<strong>Typisch:</strong> '}${inline(k.typisch)}</p>` : ''}
    </section>`).join('')}</div>`;
}

export function textZuHtml(text) {
  // Vergleichsblöcke zuerst herauslösen, weil sie Zeilenumbrüche enthalten.
  const fertig = [];
  const vorbereitet = text.replace(/^:::[ \t]*vergleich[ \t]*\n([\s\S]*?)\n:::[ \t]*$/gm, (_, inhalt) => {
    fertig.push(vergleich(inhalt));
    return `\n\n%%BLOCK${fertig.length - 1}%%\n\n`;
  });

  return vorbereitet
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const z = block.split('\n').map((s) => s.trim()).filter(Boolean);
      if (!z.length) return '';
      const platzhalter = z[0].match(/^%%BLOCK(\d+)%%$/);
      if (platzhalter) return fertig[Number(platzhalter[1])];
      const bild = z[0].match(/^\[bild:\s*([\w-]+)\]$/);
      if (bild) return bildHtml(bild[1]);
      if (z[0].startsWith('## ')) {
        const rest = z.slice(1).join(' ');
        return `<h2>${inline(z[0].slice(3))}</h2>${rest ? `<p>${inline(rest)}</p>` : ''}`;
      }
      if (z.every((s) => s.startsWith('- '))) {
        return `<ul>${z.map((s) => `<li>${inline(s.slice(2))}</li>`).join('')}</ul>`;
      }
      if (z.every((s) => /^\d+\.\s/.test(s))) {
        return `<ol>${z.map((s) => `<li>${inline(s.replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`;
      }
      if (z.every((s) => s.startsWith('|'))) return tabelle(z);
      if (z[0].startsWith('>')) return hinweis(z);
      return `<p>${inline(z.join(' '))}</p>`;
    })
    .join('\n');
}
