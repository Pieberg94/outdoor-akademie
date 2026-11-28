// Wandelt den einfachen Lektionstext in HTML um.
//
// Erlaubt sind (immer mit einer Leerzeile zwischen den Blöcken):
//   ## Überschrift
//   - Aufzählung
//   1. Nummerierte Liste
//   | Tabelle | mit | Spalten |
//   > Tipp: ...   > Merke: ...   > Achtung: ...   > Praxis: ...
//   **fett**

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

export function textZuHtml(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const z = block.split('\n').map((s) => s.trim()).filter(Boolean);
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
