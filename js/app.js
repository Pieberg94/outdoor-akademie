// Hauptlogik der App: Seiten anzeigen, Quiz steuern, Offline-Modus starten.

import { alleModule, gruppen } from '../inhalte/index.js';
import { gespraeche } from '../inhalte/gespraeche.js';
import { glossar } from '../inhalte/glossar.js';
import { textZuHtml, esc } from './text.js';
import * as fortschritt from './fortschritt.js';
import { pruefcode, normalisiereCode } from './nachweis.js';
import { topoSvg } from './topo.js';
import { gipfelkarte, gipfelVon, meter } from './gipfelbuch.js';

const app = document.getElementById('app');
let quiz = null; // Zustand des laufenden Quiz

// ---------- Hilfsfunktionen ----------

const prozent = (q) => `${Math.round(q * 100)} %`;
const finde = (id) => alleModule.find((m) => m.id === id);
const lektionZu = (modul, frage) => modul.lektionen.find((l) => l.id === frage.lektion);

function balken(anteil, label) {
  return `<div class="balken" role="progressbar" aria-label="${esc(label)}"
    aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(anteil * 100)}">
    <span style="width:${Math.round(anteil * 100)}%"></span></div>`;
}

function mischen(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function zeige(html, titel) {
  app.innerHTML = html;
  document.title = titel ? `${titel} · Outdoor-Akademie` : 'Outdoor-Akademie';
  window.scrollTo(0, 0);
  const h1 = app.querySelector('h1');
  if (h1) {
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
}

// ---------- Seiten ----------

// Fortschrittsring als SVG
function ring(anteil, groesse, staerke, label, mitText = false) {
  const r = (groesse - staerke) / 2;
  const umfang = 2 * Math.PI * r;
  const wert = Math.max(0, Math.min(1, anteil));
  return `<svg class="ring" width="${groesse}" height="${groesse}" viewBox="0 0 ${groesse} ${groesse}"
      role="img" aria-label="${esc(label)}: ${Math.round(wert * 100)} %">
    <circle class="ring-spur" cx="${groesse / 2}" cy="${groesse / 2}" r="${r}" stroke-width="${staerke}"/>
    ${wert > 0 ? `<circle class="ring-wert" cx="${groesse / 2}" cy="${groesse / 2}" r="${r}" stroke-width="${staerke}"
      stroke-dasharray="${(wert * umfang).toFixed(1)} ${umfang.toFixed(1)}" transform="rotate(-90 ${groesse / 2} ${groesse / 2})"/>` : ''}
    ${mitText ? `<text x="50%" y="50%" dy="0.35em" text-anchor="middle">${Math.round(wert * 100)}%</text>` : ''}
  </svg>`;
}

function statusText(s) {
  if (s.bestanden) return { text: 'Quiz bestanden · Nachweis bereit', klasse: 'ok' };
  const versuch = s.besteQuote != null ? ` · bester Versuch ${prozent(s.besteQuote)}` : '';
  if (s.gelesen === s.lektionen) return { text: `Bereit fürs Quiz${versuch}`, klasse: 'warn' };
  if (s.gelesen === 0) return { text: 'Noch nicht begonnen', klasse: '' };
  return { text: `${s.gelesen} von ${s.lektionen} Lektionen · Quiz ${s.quizFrei ? 'frei' : 'gesperrt'}${versuch}`, klasse: '' };
}

function naechsterSchritt(staende) {
  const mitStand = alleModule.map((m, i) => ({ m, s: staende[i] }));
  const angefangen = mitStand.find(({ s }) => s.gelesen > 0 && s.gelesen < s.lektionen);
  if (angefangen) {
    const l = angefangen.m.lektionen.find((x) => !angefangen.s.istGelesen(x.id));
    return { m: angefangen.m, label: 'Weiterlernen', titel: `${angefangen.m.titel} · ${l.titel}`, href: `#/modul/${angefangen.m.id}/lektion/${l.id}` };
  }
  const quizOffen = mitStand.find(({ s }) => s.quizFrei && !s.bestanden);
  if (quizOffen) {
    return { m: quizOffen.m, label: 'Bereit fürs Quiz', titel: quizOffen.m.titel, href: `#/modul/${quizOffen.m.id}/quiz` };
  }
  const neu = mitStand.find(({ s }) => s.gelesen === 0);
  if (neu) {
    return { m: neu.m, label: 'Als Nächstes', titel: `${neu.m.titel} · ${neu.m.lektionen[0].titel}`, href: `#/modul/${neu.m.id}/lektion/${neu.m.lektionen[0].id}` };
  }
  return null;
}

function weiterKarte(staende) {
  const schritt = naechsterSchritt(staende);
  if (!schritt) {
    return `
      <div class="karte weiter-karte fertig">
        <span class="weiter-symbol" aria-hidden="true">🏆</span>
        <div class="weiter-text"><span class="weiter-label">Alles geschafft</span><strong>Alle Quiz bestanden</strong></div>
      </div>`;
  }
  return `
    <a class="karte weiter-karte" href="${schritt.href}">
      <span class="weiter-symbol" aria-hidden="true">${schritt.m.symbol}</span>
      <span class="weiter-text"><span class="weiter-label">${schritt.label}</span><strong>${esc(schritt.titel)}</strong></span>
      <span class="weiter-pfeil" aria-hidden="true">›</span>
    </a>`;
}

function kachel(m, s, farbe) {
  const status = statusText(s);
  const anzeige = s.bestanden
    ? `<span class="kachel-haken" role="img" aria-label="Bestanden">✓</span>`
    : ring(s.anteil, 44, 5, `Fortschritt ${m.titel}`);
  return `
    <a class="kachel" href="#/modul/${m.id}">
      <span class="kachel-symbol ${farbe}" aria-hidden="true">${m.symbol}</span>
      <span class="kachel-text">
        <span class="kachel-titel">${esc(m.titel)}</span>
        <span class="kachel-kurz">${esc(m.kurz)}</span>
        <span class="kachel-status ${status.klasse}">${status.text}${m.status ? ` <span class="pill warn">${esc(m.status)}</span>` : ''}</span>
      </span>
      ${anzeige}
    </a>`;
}

function zeigeStart() {
  const staende = alleModule.map((m) => fortschritt.modulStand(m));
  const standVon = (m) => staende[alleModule.indexOf(m)];
  const gesamt = staende.reduce((s, x) => s + x.anteil, 0) / (alleModule.length || 1);
  const bestanden = staende.filter((s) => s.bestanden).length;
  const vorname = fortschritt.name().split(' ')[0];

  const gruppenHtml = gruppen.map((g) => `
    <section class="gruppe">
      <h2 class="gruppe-titel">${esc(g.titel)}</h2>
      <div class="kacheln">${g.module.map((m) => kachel(m, standVon(m), g.farbe)).join('')}</div>
    </section>`).join('');

  zeige(`
    <section class="held">
      ${topoSvg({ breite: 900, hoehe: 420, seed: 3, stufen: 18, zelle: 8, klasse: 'topo' })}
      <div class="held-inhalt">
        <div>
          <p class="held-gruss">${vorname ? `Hallo ${esc(vorname)}` : 'Willkommen'}</p>
          <h1>Fachwissen für die Beratung</h1>
          <div class="held-links">
            <a class="held-link" href="#/gipfelbuch">🏔️ Gipfelbuch · ${bestanden} von ${alleModule.length}</a>
            <a class="held-link" href="#/glossar">📖 Glossar</a>
          </div>
        </div>
        ${ring(gesamt, 76, 8, 'Gesamtfortschritt', true)}
      </div>
    </section>
    ${weiterKarte(staende)}
    ${tagesfrageHtml()}
    ${speicherHinweis()}
    ${gruppenHtml}
    <section class="gruppe">
      <h2 class="gruppe-titel">Gesprächstraining</h2>
      <p class="leise klein-text gruppe-text">Übe echte Kundengespräche: Du wählst die Antworten, der Kunde reagiert.</p>
      <div class="kacheln">${gespraeche.map(gespraechKachel).join('')}</div>
    </section>
    ${nachweisListe(staende)}
    <footer class="fuss">
      <p class="leise klein-text">Die Inhalte sind ein Entwurf und noch nicht fachlich geprüft.</p>
      <div class="fuss-knoepfe">
        <a class="knopf zweit klein" href="#/pruefen">Nachweis prüfen (Filialleitung)</a>
        <button class="knopf zweit klein" type="button" data-aktion="zuruecksetzen">Fortschritt zurücksetzen</button>
      </div>
    </footer>
  `);
}

// ---------- Frage des Tages ----------
// Jeden Tag eine andere Frage aus allen Fragenpools. Alle sehen am selben Tag dieselbe Frage.

const TAGESFRAGE_SCHLUESSEL = 'outdoor-akademie:frage-des-tages';

function tagesnummer() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}

// Zufallszahlen, die bei gleichem Startwert immer gleich sind
function zufallMitStart(start) {
  let s = start >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function tagesfrage() {
  const pool = alleModule.flatMap((m) => m.quiz.map((f) => ({ m, f })));
  const tag = tagesnummer();
  const { m, f } = pool[(tag * 7919) % pool.length];
  const zufall = zufallMitStart(tag);
  const reihenfolge = f.antworten.map((_, i) => i);
  for (let i = reihenfolge.length - 1; i > 0; i--) {
    const j = Math.floor(zufall() * (i + 1));
    [reihenfolge[i], reihenfolge[j]] = [reihenfolge[j], reihenfolge[i]];
  }
  return { tag, m, f, reihenfolge };
}

let tagesWahl = null; // Ersatz, falls der Browser nichts speichern kann

function tagesAntwort(tag) {
  let s = tagesWahl;
  try {
    s = JSON.parse(localStorage.getItem(TAGESFRAGE_SCHLUESSEL)) ?? tagesWahl;
  } catch { /* nicht lesbar */ }
  return s?.tag === tag ? s.wahl : null;
}

function tagesfrageHtml() {
  const { tag, m, f, reihenfolge } = tagesfrage();
  const wahl = tagesAntwort(tag);
  const beantwortet = wahl != null;
  const ok = wahl === f.richtig;
  const quelle = lektionZu(m, f);

  const antworten = reihenfolge.map((idx) => {
    let klasse = 'antwort';
    if (beantwortet && idx === f.richtig) klasse += ' richtig';
    else if (beantwortet && idx === wahl) klasse += ' falsch';
    return `<button type="button" class="${klasse}" data-aktion="tagesfrage" data-index="${idx}"
      ${beantwortet ? 'disabled' : ''}>${esc(f.antworten[idx])}</button>`;
  }).join('');

  const auswertung = beantwortet ? `
    <div class="rueckmeldung ${ok ? 'ok' : 'nein'}" role="status" tabindex="-1">
      <strong>${ok ? 'Richtig!' : 'Leider nicht richtig.'}</strong>
      <p>${esc(f.erklaerung)}</p>
      ${quelle ? `<p><a href="#/modul/${m.id}/lektion/${quelle.id}">Nachlesen: ${esc(quelle.titel)} →</a></p>` : ''}
    </div>
    <p class="klein-text leise tagesfrage-fuss">Morgen gibt es eine neue Frage.</p>` : '';

  return `
    <section class="karte tagesfrage" id="tagesfrage" aria-labelledby="tagesfrage-titel">
      <div class="tagesfrage-kopf">
        <span class="tagesfrage-label">💡 Frage des Tages</span>
        <span class="tagesfrage-modul">${m.symbol} ${esc(m.titel)}</span>
      </div>
      ${f.situation ? `<p class="tagesfrage-situation">${esc(f.situation)}</p>` : ''}
      <h2 class="tagesfrage-frage" id="tagesfrage-titel">${esc(f.frage)}</h2>
      <div class="antworten">${antworten}</div>
      ${auswertung}
    </section>`;
}

function beantworteTagesfrage(wahl) {
  tagesWahl = { tag: tagesnummer(), wahl };
  try {
    localStorage.setItem(TAGESFRAGE_SCHLUESSEL, JSON.stringify(tagesWahl));
  } catch { /* nicht speicherbar: gilt dann nur bis zum Neuladen */ }
  const alt = document.getElementById('tagesfrage');
  if (!alt) return;
  alt.outerHTML = tagesfrageHtml();
  document.querySelector('#tagesfrage .rueckmeldung')?.focus({ preventScroll: true });
}

const HINWEIS_SCHLUESSEL = 'outdoor-akademie:hinweis-speicher';

function istInstalliert() {
  return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
}

function speicherHinweis() {
  try {
    if (localStorage.getItem(HINWEIS_SCHLUESSEL) === '1') return '';
  } catch { /* Speicher nicht verfügbar: Hinweis trotzdem zeigen */ }
  const tipp = istInstalliert()
    ? 'Sichere deine Nachweise zusätzlich als PDF.'
    : 'Tipp: Installiere die App auf deinem Gerät, dann bleibt er sicherer erhalten. Sichere deine Nachweise zusätzlich als PDF.';
  // Status (dauerhaft geschützt?) wird nachgeladen
  navigator.storage?.persisted?.().then((ja) => {
    const status = document.getElementById('speicher-status');
    if (status && ja) status.textContent = '✓ Der Browser hält deine Daten dauerhaft.';
  }).catch(() => {});
  return `
    <aside class="hinweis speicher-hinweis" id="speicher-hinweis">
      <strong><span aria-hidden="true">💾</span> Dein Fortschritt</strong>
      <p>Er wird nur in diesem Browser auf diesem Gerät gespeichert, nicht in einem Konto. ${tipp}</p>
      <p class="klein-text" id="speicher-status"></p>
      <button class="knopf zweit klein" type="button" data-aktion="hinweis-ok">Verstanden</button>
    </aside>`;
}

function nachweisListe(staende) {
  const bestandene = alleModule.filter((m, i) => staende[i].bestanden);
  if (!bestandene.length) return '';
  return `
    <section class="meine-nachweise">
      <h2>Meine Nachweise</h2>
      <ul class="lektionen">
        ${bestandene.map((m) => `
          <li class="erledigt"><a href="#/nachweis/${m.id}">
            <span class="nr" aria-hidden="true">✓</span>
            <span class="titel">${esc(m.titel)}</span>
            <span class="dauer">Nachweis →</span>
          </a></li>`).join('')}
      </ul>
    </section>`;
}

function zeigeModul(m) {
  const s = fortschritt.modulStand(m);
  const liste = m.lektionen.map((l, i) => `
    <li class="${s.istGelesen(l.id) ? 'erledigt' : ''}">
      <a href="#/modul/${m.id}/lektion/${l.id}">
        <span class="nr" aria-hidden="true">${s.istGelesen(l.id) ? '✓' : i + 1}</span>
        <span class="titel">${esc(l.titel)}</span>
        <span class="dauer">${l.minuten} Min.</span>
        <span class="sr-only">${s.istGelesen(l.id) ? '(gelesen)' : ''}</span>
      </a>
    </li>`).join('');

  const quizStatus = s.bestanden
    ? `<span class="pill ok">Bestanden mit ${prozent(s.besteQuote)}</span>`
    : s.besteQuote != null ? `<span class="pill">Bestes Ergebnis: ${prozent(s.besteQuote)}</span>` : '';

  zeige(`
    <a class="zurueck" href="#/">← Alle Themen</a>
    <h1>${m.symbol} ${esc(m.titel)}</h1>
    <p>${esc(m.beschreibung)}</p>
    ${m.status ? '<p class="leise klein-text">Hinweis: Dieses Modul ist ein Entwurf und noch nicht fachlich geprüft.</p>' : ''}
    <h2>Lektionen</h2>
    <ol class="lektionen">${liste}</ol>
    ${gespraecheFuer(m.id).length ? `
      <h2>Gesprächstraining</h2>
      <div class="kacheln modul-gespraeche">${gespraecheFuer(m.id).map(gespraechKachel).join('')}</div>` : ''}
    ${s.quizFrei ? `
    <div class="karte">
      <h2>Quiz</h2>
      <p class="leise">${fragenProDurchgang(m)} Fragen${m.quiz.length > fragenProDurchgang(m)
        ? `, jedes Mal neu gemischt aus ${m.quiz.length}` : ''} · bestanden ab ${prozent(fortschritt.BESTEHEN_AB)}</p>
      <div class="meta" style="margin:0 0 14px">${quizStatus}</div>
      ${s.bestanden ? `<a class="knopf breit" style="margin-bottom:10px" href="#/nachweis/${m.id}">Nachweis anzeigen</a>` : ''}
      <a class="knopf breit${s.bestanden ? ' zweit' : ''}" href="#/modul/${m.id}/quiz">${s.besteQuote != null ? 'Quiz wiederholen' : 'Quiz starten'}</a>
    </div>` : gesperrtKarte(m, s)}
  `, m.titel);
}

function gesperrtKarte(m, s) {
  const fehlt = s.benoetigt - s.gelesen;
  const naechste = m.lektionen.find((l) => !s.istGelesen(l.id)) || m.lektionen[0];
  return `
    <div class="karte gesperrt">
      <h2><span aria-hidden="true">🔒</span> Quiz noch gesperrt</h2>
      <p class="leise">Das Quiz wird freigeschaltet, wenn du ${s.benoetigt} von ${s.lektionen} Lektionen gelesen hast.
        Noch ${fehlt} ${fehlt === 1 ? 'Lektion' : 'Lektionen'}.</p>
      ${balken(s.gelesen / s.benoetigt, 'Fortschritt bis zum Quiz')}
      <a class="knopf breit" style="margin-top:16px" href="#/modul/${m.id}/lektion/${naechste.id}">Weiterlesen: ${esc(naechste.titel)}</a>
    </div>`;
}

function zeigeGesperrt(m) {
  zeige(`
    <a class="zurueck" href="#/modul/${m.id}">← ${esc(m.titel)}</a>
    <h1>Erst lesen, dann testen</h1>
    ${gesperrtKarte(m, fortschritt.modulStand(m))}
  `, `Quiz gesperrt: ${m.titel}`);
}

function zeigeLektion(m, i) {
  const l = m.lektionen[i];
  const s = fortschritt.modulStand(m);
  const vorher = i > 0 ? `#/modul/${m.id}/lektion/${m.lektionen[i - 1].id}` : `#/modul/${m.id}`;
  const istLetzte = i === m.lektionen.length - 1;
  const quizDanachFrei = s.gelesen + (s.istGelesen(l.id) ? 0 : 1) >= s.benoetigt;

  let weiter = `#/modul/${m.id}/lektion/${m.lektionen[i + 1]?.id}`;
  let weiterText = 'Gelesen, weiter →';
  if (istLetzte) {
    weiter = quizDanachFrei ? `#/modul/${m.id}/quiz` : `#/modul/${m.id}`;
    weiterText = quizDanachFrei ? 'Gelesen, zum Quiz →' : 'Gelesen, zur Übersicht →';
  }

  const segmente = m.lektionen.map((x, j) => {
    const art = j === i ? 'aktuell' : s.istGelesen(x.id) ? 'gelesen' : '';
    return `<span class="${art}"></span>`;
  }).join('');

  zeige(`
    <a class="zurueck" href="#/modul/${m.id}">← ${esc(m.titel)}</a>
    <div class="segmente" aria-hidden="true">${segmente}</div>
    <p class="leise klein-text">Lektion ${i + 1} von ${m.lektionen.length} · ${l.minuten} Min.</p>
    <h1>${esc(l.titel)}</h1>
    <article class="inhalt">${textZuHtml(l.text)}</article>
    <div class="knopfreihe">
      <a class="knopf zweit" href="${vorher}">← Zurück</a>
      <a class="knopf" href="${weiter}" data-aktion="gelesen" data-modul="${m.id}" data-lektion="${l.id}">${weiterText}</a>
    </div>
  `, l.titel);
  markiereBegriffe(app.querySelector('.inhalt'), m, l);
}

// ---------- Quiz ----------

const STANDARD_FRAGEN_PRO_DURCHGANG = 10;
const fragenProDurchgang = (m) => Math.min(m.quizAnzahl ?? STANDARD_FRAGEN_PRO_DURCHGANG, m.quiz.length);

function starteQuiz(m) {
  quiz = {
    modul: m,
    fragen: mischen(m.quiz).slice(0, fragenProDurchgang(m)).map((f) => ({
      ...f,
      antworten: mischen(f.antworten.map((text, idx) => ({ text, richtig: idx === f.richtig }))),
    })),
    nr: 0,
    auswahl: null,
    geprueft: false,
    richtige: 0,
    fehler: [],
  };
  zeigeFrage();
}

function zeigeFrage() {
  const { modul: m, fragen, nr, auswahl, geprueft } = quiz;
  const f = fragen[nr];
  const istLetzte = nr === fragen.length - 1;

  const antworten = f.antworten.map((a, idx) => {
    let klasse = 'antwort';
    if (geprueft && a.richtig) klasse += ' richtig';
    else if (geprueft && idx === auswahl) klasse += ' falsch';
    return `<button type="button" class="${klasse}" role="radio"
      aria-checked="${idx === auswahl}" data-aktion="antwort" data-index="${idx}"
      ${geprueft ? 'disabled' : ''}>${esc(a.text)}</button>`;
  }).join('');

  const quelle = lektionZu(m, f);
  let unten;
  if (!geprueft) {
    unten = `<button type="button" class="knopf breit" data-aktion="pruefen" ${auswahl == null ? 'disabled' : ''}>Antwort prüfen</button>`;
  } else {
    const ok = f.antworten[auswahl].richtig;
    unten = `
      <div class="rueckmeldung ${ok ? 'ok' : 'nein'}" role="status">
        <strong>${ok ? 'Richtig!' : 'Leider nicht richtig.'}</strong>
        <p>${esc(f.erklaerung)}</p>
        ${quelle ? `<p class="klein-text leise">Steht in der Lektion „${esc(quelle.titel)}“.</p>` : ''}
      </div>
      <button type="button" class="knopf breit" data-aktion="naechste">${istLetzte ? 'Ergebnis anzeigen' : 'Nächste Frage →'}</button>`;
  }

  zeige(`
    <a class="zurueck" href="#/modul/${m.id}">← Quiz abbrechen</a>
    <p class="leise klein-text">Frage ${nr + 1} von ${fragen.length}</p>
    ${balken(nr / fragen.length, 'Quizfortschritt')}
    <div style="height:18px"></div>
    ${f.situation ? `<div class="situation"><span class="label">Kundensituation</span><p>${esc(f.situation)}</p></div>` : ''}
    <h1 class="frage">${esc(f.frage)}</h1>
    <div class="antworten" role="radiogroup" aria-label="Antworten">${antworten}</div>
    ${unten}
  `, `Quiz: ${m.titel}`);
}

function zeigeErgebnis() {
  const { modul: m, fragen, richtige, fehler } = quiz;
  const quote = richtige / fragen.length;
  fortschritt.quizErgebnis(m.id, quote);
  const bestanden = quote >= fortschritt.BESTEHEN_AB;

  const rueckblick = fehler.length ? `
    <section class="rueckblick">
      <h2>Das solltest du dir noch einmal ansehen</h2>
      ${fehler.map((f) => `
        <div class="karte">
          <h3>${esc(f.frage)}</h3>
          <p><strong>Richtig:</strong> ${esc(f.antworten.find((a) => a.richtig).text)}</p>
          <p class="leise">${esc(f.erklaerung)}</p>
          ${lektionZu(m, f) ? `<a href="#/modul/${m.id}/lektion/${f.lektion}">Nachlesen: ${esc(lektionZu(m, f).titel)} →</a>` : ''}
        </div>`).join('')}
    </section>` : '';

  zeige(`
    <div class="karte ergebnis">
      <h1>${bestanden ? 'Bestanden!' : 'Noch nicht bestanden'}</h1>
      <div class="zahl">${prozent(quote)}</div>
      <p class="leise">${richtige} von ${fragen.length} Fragen richtig. Bestanden ab ${prozent(fortschritt.BESTEHEN_AB)}.</p>
      ${bestanden ? `<a class="gipfel-erreicht" href="#/gipfelbuch">🚩 Gipfel erreicht: <strong>${esc(gipfelVon(m).name)} · ${meter(gipfelVon(m).hoehe)}</strong></a>` : ''}
    </div>
    ${rueckblick}
    <div class="knopfreihe">
      <a class="knopf zweit" href="#/modul/${m.id}">Zum Modul</a>
      ${bestanden
        ? `<a class="knopf" href="#/nachweis/${m.id}">Nachweis anzeigen</a>`
        : '<button type="button" class="knopf" data-aktion="quiz-neu">Nochmal versuchen</button>'}
    </div>
  `, `Ergebnis: ${m.titel}`);
}

// ---------- Gipfelbuch ----------

function zeigeGipfelbuch() {
  const staende = alleModule.map((m) => fortschritt.modulStand(m));
  const erreicht = alleModule.filter((m, i) => staende[i].bestanden);
  const hoehenmeter = erreicht.reduce((summe, m) => summe + gipfelVon(m).hoehe, 0);
  const hoechster = erreicht.reduce((best, m) => (!best || gipfelVon(m).hoehe > gipfelVon(best).hoehe ? m : best), null);

  const eintraege = erreicht
    .map((m) => ({ m, datum: fortschritt.bestandenAm(m.id), quote: fortschritt.modulStand(m).besteQuote }))
    .sort((a, b) => (b.datum || '').localeCompare(a.datum || ''));

  const liste = eintraege.length
    ? `<ul class="gipfel-eintraege">${eintraege.map(({ m, datum, quote }) => `
        <li><a href="#/modul/${m.id}">
          <span class="eintrag-datum">${datum ? datumDeutsch(datum) : '–'}</span>
          <span class="eintrag-text"><strong>${esc(gipfelVon(m).name)} · ${meter(gipfelVon(m).hoehe)}</strong>
            <span class="leise">${m.symbol} ${esc(m.titel)} · ${prozent(quote)}</span></span>
          <span class="eintrag-fahne" aria-hidden="true">🚩</span>
        </a></li>`).join('')}</ul>`
    : '<p class="leise">Noch keine Einträge. Bestehe dein erstes Quiz, dann steht hier dein erster Gipfel.</p>';

  zeige(`
    <a class="zurueck" href="#/">← Alle Themen</a>
    <h1>Gipfelbuch</h1>
    <p class="leise">Jedes bestandene Quiz ist ein erreichter Gipfel. Tippe auf einen Gipfel, um zum Modul zu kommen.</p>
    <div class="gipfel-statistik">
      <div class="kennzahl"><span class="kennzahl-wert">${erreicht.length} / ${alleModule.length}</span><span class="kennzahl-text">Gipfel erreicht</span></div>
      <div class="kennzahl"><span class="kennzahl-wert">${meter(hoehenmeter)}</span><span class="kennzahl-text">Höhenmeter gesammelt</span></div>
      <div class="kennzahl"><span class="kennzahl-wert">${hoechster ? meter(gipfelVon(hoechster).hoehe) : '–'}</span><span class="kennzahl-text">${hoechster ? `höchster Gipfel: ${esc(gipfelVon(hoechster).name)}` : 'höchster Gipfel'}</span></div>
    </div>
    <div class="gipfelkarte">${gipfelkarte(alleModule, staende, esc)}</div>
    <h2>Einträge im Gipfelbuch</h2>
    ${liste}
  `, 'Gipfelbuch');
}

// ---------- Gesprächstraining ----------

// ---------- Glossar ----------

const ohneAkzente = (s) => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
const glossarId = (g) => ohneAkzente(g.begriff).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const formenVon = (g) => g.formen ?? [g.begriff];
const fuerRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Modul und Lektion, in der ein Begriff erklärt wird
const quellenCache = new Map();
function begriffQuelle(g) {
  if (!quellenCache.has(g)) {
    const m = finde(g.modul);
    const l = m?.lektionen.find((x) => (g.lektion ? x.id === g.lektion
      : formenVon(g).some((f) => x.titel.includes(f) || x.text.includes(f)))) ?? null;
    quellenCache.set(g, m ? { m, l } : null);
  }
  return quellenCache.get(g);
}

// Macht Fachbegriffe in einer Lektion antippbar (jeden Begriff nur beim ersten Vorkommen).
// In der Lektion, die den Begriff selbst erklärt, bleibt er normaler Text.
function markiereBegriffe(wurzel, m, l) {
  const zuordnung = new Map();
  for (const g of glossar) {
    const q = begriffQuelle(g);
    if (q && q.m === m && q.l === l) continue;
    for (const f of formenVon(g)) zuordnung.set(f, g);
  }
  if (!wurzel || !zuordnung.size) return;
  const formen = [...zuordnung.keys()].sort((a, b) => b.length - a.length).map(fuerRegex);
  const muster = new RegExp(`(?<![\\p{L}\\d])(${formen.join('|')})(?:e|n|en|s|es)?(?![\\p{L}\\d])`, 'gu');

  const walker = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest('h1, h2, h3, a, button, svg, figure, .etikett, th')
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const knoten = [];
  while (walker.nextNode()) knoten.push(walker.currentNode);

  const erledigt = new Set();
  for (const n of knoten) {
    const text = n.nodeValue;
    const teile = [];
    let letzte = 0;
    for (const t of text.matchAll(muster)) {
      const g = zuordnung.get(t[1]);
      if (erledigt.has(g)) continue;
      erledigt.add(g);
      teile.push(document.createTextNode(text.slice(letzte, t.index)));
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'begriff';
      knopf.dataset.aktion = 'begriff';
      knopf.dataset.begriff = glossarId(g);
      knopf.setAttribute('aria-haspopup', 'dialog');
      knopf.textContent = t[0];
      teile.push(knopf);
      letzte = t.index + t[0].length;
    }
    if (teile.length) {
      teile.push(document.createTextNode(text.slice(letzte)));
      n.replaceWith(...teile);
    }
  }
}

let begriffAusloeser = null;

function schliesseBegriff() {
  const box = document.getElementById('begriff-info');
  if (!box) return;
  box.remove();
  if (begriffAusloeser?.isConnected) begriffAusloeser.focus({ preventScroll: true });
  begriffAusloeser = null;
}

function zeigeBegriff(id, ausloeser) {
  const g = glossar.find((x) => glossarId(x) === id);
  if (!g) return;
  document.getElementById('begriff-info')?.remove();
  const q = begriffQuelle(g);
  const box = document.createElement('div');
  box.id = 'begriff-info';
  box.className = 'begriff-info';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-labelledby', 'begriff-info-titel');
  box.innerHTML = `
    <div class="begriff-info-kopf">
      <strong id="begriff-info-titel">${esc(g.begriff)}</strong>
      <button type="button" class="begriff-zu" data-zu aria-label="Erklärung schließen">✕</button>
    </div>
    <p>${esc(g.text)}</p>
    <div class="begriff-links">
      ${q?.l ? `<a href="#/modul/${q.m.id}/lektion/${q.l.id}">${q.m.symbol} ${esc(q.l.titel)} →</a>` : ''}
      <a href="#/glossar/${id}">Im Glossar</a>
    </div>`;
  document.body.append(box);
  begriffAusloeser = ausloeser;
  box.querySelector('.begriff-zu').focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const box = document.getElementById('begriff-info');
  if (!box) return;
  if (e.target.closest('[data-zu]')) return schliesseBegriff();
  if (e.target.closest('#begriff-info a')) return box.remove();
  if (!e.target.closest('#begriff-info, .begriff')) schliesseBegriff();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') schliesseBegriff();
});
window.addEventListener('hashchange', () => document.getElementById('begriff-info')?.remove());

function anfangsbuchstabe(begriff) {
  const b = ohneAkzente(begriff)[0].toUpperCase();
  return /[A-Z]/.test(b) ? b : '0–9';
}

function zeigeGlossar(markiert) {
  const sortiert = [...glossar].sort((a, b) => a.begriff.localeCompare(b.begriff, 'de'));
  const gruppen = new Map();
  for (const g of sortiert) {
    const b = anfangsbuchstabe(g.begriff);
    if (!gruppen.has(b)) gruppen.set(b, []);
    gruppen.get(b).push(g);
  }

  const eintrag = (g) => {
    const id = glossarId(g);
    const q = begriffQuelle(g);
    const suche = ohneAkzente([g.begriff, ...formenVon(g), g.text, q?.m.titel ?? ''].join(' '));
    return `
      <article class="karte glossar-eintrag" id="begriff-${id}" data-suche="${esc(suche)}">
        <h3>${esc(g.begriff)}</h3>
        <p>${esc(g.text)}</p>
        ${q?.l ? `<a class="glossar-quelle" href="#/modul/${q.m.id}/lektion/${q.l.id}">${q.m.symbol} ${esc(q.m.titel)} · ${esc(q.l.titel)} →</a>` : ''}
      </article>`;
  };

  zeige(`
    <a class="zurueck" href="#/">← Alle Themen</a>
    <h1>Glossar</h1>
    <p class="leise">${glossar.length} Fachbegriffe aus allen Modulen. In den Lektionen sind sie unterstrichen: einfach antippen.</p>
    <div class="glossar-suche">
      <label class="sr-only" for="glossar-suche">Begriff suchen</label>
      <input type="search" id="glossar-suche" placeholder="Suchen, z. B. RET oder Hallux" autocomplete="off" enterkeyhint="search">
    </div>
    <p class="leise glossar-leer" id="glossar-leer" hidden>Kein Begriff gefunden.</p>
    <nav class="glossar-abc" aria-label="Buchstaben">${[...gruppen.keys()].map((b) => `<a href="#/glossar" data-aktion="buchstabe" data-buchstabe="${b}">${b}</a>`).join('')}</nav>
    ${[...gruppen].map(([b, liste]) => `
      <section class="glossar-gruppe" id="buchstabe-${b}" aria-labelledby="titel-${b}">
        <h2 class="gruppe-titel" id="titel-${b}">${b}</h2>
        ${liste.map(eintrag).join('')}
      </section>`).join('')}
  `, 'Glossar');

  const ziel = markiert && document.getElementById(`begriff-${markiert}`);
  if (ziel) {
    ziel.classList.add('hervor');
    ziel.scrollIntoView({ block: 'center' });
  }
}

function filtereGlossar(eingabe) {
  const wort = ohneAkzente(eingabe.trim());
  let treffer = 0;
  app.querySelectorAll('.glossar-gruppe').forEach((gruppe) => {
    let sichtbar = 0;
    gruppe.querySelectorAll('.glossar-eintrag').forEach((e) => {
      const passt = !wort || e.dataset.suche.includes(wort);
      e.hidden = !passt;
      if (passt) sichtbar++;
    });
    gruppe.hidden = sichtbar === 0;
    treffer += sichtbar;
  });
  app.querySelector('.glossar-abc').hidden = Boolean(wort);
  document.getElementById('glossar-leer').hidden = treffer > 0;
}

app.addEventListener('input', (e) => {
  if (e.target.id === 'glossar-suche') filtereGlossar(e.target.value);
});

const BEWERTUNG = {
  gut: { punkte: 2, label: 'Gut gemacht' },
  ok: { punkte: 1, label: 'Geht besser' },
  schlecht: { punkte: 0, label: 'Lieber nicht' },
};
let gespraech = null; // Zustand des laufenden Gesprächs

function gespraechKachel(g) {
  const beste = fortschritt.gespraechBestwert(g.id);
  const modul = finde(g.modul);
  return `
    <a class="kachel" href="#/gespraech/${g.id}">
      <span class="kachel-symbol blau" aria-hidden="true">${g.kunde.symbol}</span>
      <span class="kachel-text">
        <span class="kachel-titel">${esc(g.titel)}</span>
        <span class="kachel-kurz">${esc(g.kunde.name)}${modul ? ` · ${esc(modul.titel)}` : ''}</span>
        <span class="kachel-status ${beste != null && beste >= 0.8 ? 'ok' : ''}">${beste != null ? `Bestes Ergebnis ${prozent(beste)}` : 'Noch nicht geübt'}</span>
      </span>
      ${beste != null && beste >= 0.8
        ? '<span class="kachel-haken" role="img" aria-label="Top beraten">✓</span>'
        : ring(beste ?? 0, 44, 5, `Gespräch ${g.titel}`)}
    </a>`;
}

function gespraecheFuer(modulId) {
  return gespraeche.filter((g) => g.modul === modulId);
}

function starteGespraech(g) {
  const start = g.schritte[g.start];
  gespraech = {
    g,
    schrittId: g.start,
    optionen: mischen(start.optionen),
    verlauf: [{ art: 'kunde', text: start.kunde }],
    punkte: 0,
    entscheidungen: 0,
    zaehler: { gut: 0, ok: 0, schlecht: 0 },
  };
  zeige(gespraechHtml(), `Gespräch: ${g.titel}`);
}

function gespraechHtml() {
  const { g, verlauf, optionen, schrittId } = gespraech;
  const schritt = g.schritte[schrittId];
  const zurueck = finde(g.modul) ? `#/modul/${g.modul}` : '#/';

  const chat = verlauf.map((e) => {
    if (e.art === 'kunde') {
      return `<div class="chat-zeile kunde"><span class="chat-avatar" aria-hidden="true">${g.kunde.symbol}</span>
        <p class="blase kunde"><span class="sr-only">${esc(g.kunde.name)}: </span>${esc(e.text)}</p></div>`;
    }
    if (e.art === 'ich') return `<div class="chat-zeile ich"><p class="blase ich"><span class="sr-only">Du: </span>${esc(e.text)}</p></div>`;
    return `<div class="coach ${e.bewertung}"><strong>${BEWERTUNG[e.bewertung].label}</strong><p>${esc(e.text)}</p></div>`;
  }).join('');

  let unten;
  if (schritt.ende) {
    const quote = gespraech.entscheidungen ? gespraech.punkte / (2 * gespraech.entscheidungen) : 0;
    const urteil = quote >= 0.8 ? 'Top beraten! 🏆' : quote >= 0.5 ? 'Solide Beratung' : 'Da geht noch mehr';
    const z = gespraech.zaehler;
    unten = `
      <div class="karte ergebnis gespraech-ende" role="status">
        <h2>${urteil}</h2>
        <div class="zahl">${prozent(quote)}</div>
        <p class="leise">${z.gut}× gut gemacht · ${z.ok}× geht besser · ${z.schlecht}× lieber nicht</p>
      </div>
      <div class="knopfreihe">
        <a class="knopf zweit" href="${zurueck}">${finde(g.modul) ? 'Zum Modul' : 'Zur Übersicht'}</a>
        <button type="button" class="knopf" data-aktion="gespraech-neu">Nochmal üben</button>
      </div>`;
  } else {
    unten = `
      <p class="optionen-frage">Was antwortest du?</p>
      <div class="optionen">${optionen.map((o, i) => `
        <button type="button" class="antwort" data-aktion="gespraech-wahl" data-index="${i}">${esc(o.text)}</button>`).join('')}
      </div>`;
  }

  return `
    <a class="zurueck" href="${zurueck}">← Gespräch beenden</a>
    <p class="leise klein-text">Gesprächstraining</p>
    <h1>${esc(g.titel)}</h1>
    <div class="situation"><span class="label">Kundin oder Kunde</span>
      <p><strong>${g.kunde.symbol} ${esc(g.kunde.name)}:</strong> ${esc(g.kunde.info)}</p></div>
    <div class="chat">${chat}</div>
    ${unten}`;
}

function waehleAntwort(index) {
  const o = gespraech.optionen[index];
  if (!o) return;
  const naechster = gespraech.g.schritte[o.weiter];
  gespraech.verlauf.push({ art: 'ich', text: o.text });
  gespraech.verlauf.push({ art: 'coach', bewertung: o.bewertung, text: o.feedback });
  gespraech.verlauf.push({ art: 'kunde', text: naechster.kunde });
  gespraech.punkte += BEWERTUNG[o.bewertung].punkte;
  gespraech.entscheidungen++;
  gespraech.zaehler[o.bewertung]++;
  gespraech.schrittId = o.weiter;
  gespraech.optionen = naechster.ende ? [] : mischen(naechster.optionen);
  if (naechster.ende) {
    fortschritt.gespraechErgebnis(gespraech.g.id, gespraech.punkte / (2 * gespraech.entscheidungen));
  }
  app.innerHTML = gespraechHtml();
  const hinweise = app.querySelectorAll('.coach');
  hinweise[hinweise.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  (app.querySelector('.optionen .antwort') || app.querySelector('.gespraech-ende'))?.focus?.({ preventScroll: true });
}

// ---------- Nachweis ----------

const datumDeutsch = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });

function nameFormular(m, aendern) {
  return `
    <a class="zurueck" href="#/modul/${m.id}">← ${esc(m.titel)}</a>
    <h1>${aendern ? 'Name ändern' : 'Nachweis erstellen'}</h1>
    <p>Für den Nachweis brauchen wir deinen Namen. Er wird nur auf diesem Gerät gespeichert.</p>
    <form class="karte formular" data-form="name" data-modul="${m.id}">
      <label>Vor- und Nachname
        <input name="name" required autocomplete="name" value="${esc(fortschritt.name())}" maxlength="80">
      </label>
      <button class="knopf breit" type="submit">Nachweis anzeigen</button>
    </form>`;
}

async function zeigeNachweis(m, nameAendern = false) {
  const daten = fortschritt.nachweisDaten(m);
  if (!daten) {
    zeige(`
      <a class="zurueck" href="#/modul/${m.id}">← ${esc(m.titel)}</a>
      <h1>Noch kein Nachweis</h1>
      <p>Den Nachweis gibt es, sobald du das Quiz zu „${esc(m.titel)}“ bestanden hast.</p>
      <a class="knopf" href="#/modul/${m.id}">Zum Modul</a>
    `, 'Nachweis');
    return;
  }
  const name = fortschritt.name();
  if (!name || nameAendern) {
    zeige(nameFormular(m, nameAendern), 'Nachweis erstellen');
    return;
  }
  const code = await pruefcode(name, m.id, daten.datum, daten.prozent);
  zeige(`
    <a class="zurueck" href="#/modul/${m.id}">← ${esc(m.titel)}</a>
    <article class="nachweis" aria-label="Schulungsnachweis">
      <div class="nachweis-kopf"><img src="icons/icon.svg?v=2" alt="" width="28" height="28"> Outdoor-Akademie</div>
      <p class="nachweis-label">Schulungsnachweis</p>
      <h1>${esc(name)}</h1>
      <p>hat das Modul</p>
      <p class="nachweis-modul">${m.symbol} ${esc(m.titel)}</p>
      <p>erfolgreich abgeschlossen.</p>
      <dl class="nachweis-daten">
        <div><dt>Bestanden am</dt><dd>${datumDeutsch(daten.datum)}</dd></div>
        <div><dt>Ergebnis</dt><dd>${daten.prozent} %</dd></div>
        <div><dt>Lektionen</dt><dd>${daten.gelesen} von ${daten.lektionen}</dd></div>
        <div><dt>Prüfcode</dt><dd class="code">${code}</dd></div>
      </dl>
    </article>
    <div class="knopfreihe">
      <button type="button" class="knopf zweit" data-aktion="nachweis-name" data-modul="${m.id}">Name ändern</button>
      <button type="button" class="knopf" data-aktion="nachweis-drucken">Drucken / als PDF</button>
    </div>
    <p class="leise klein-text nachweis-hinweis">Zeig diesen Nachweis deiner Filialleitung. Sie kann den Prüfcode unter „Nachweis prüfen“ auf der Startseite kontrollieren.</p>
  `, `Nachweis: ${m.titel}`);
}

function zeigePruefen() {
  const optionen = alleModule.map((m) => `<option value="${m.id}">${esc(m.titel)}</option>`).join('');
  zeige(`
    <a class="zurueck" href="#/">← Alle Themen</a>
    <h1>Nachweis prüfen</h1>
    <p>Für Filialleitungen: Gib die Angaben vom Nachweis ein. Passt der Prüfcode dazu, wurden Name, Modul, Datum und Ergebnis nicht verändert.</p>
    <form class="karte formular" data-form="pruefen">
      <label>Name<input name="name" required maxlength="80"></label>
      <label>Modul<select name="modul">${optionen}</select></label>
      <label>Bestanden am<input name="datum" type="date" required></label>
      <label>Ergebnis in %<input name="prozent" type="number" min="0" max="100" required></label>
      <label>Prüfcode<input name="code" required placeholder="XXXX-XXXX" autocapitalize="characters" spellcheck="false"></label>
      <button class="knopf breit" type="submit">Prüfen</button>
    </form>
    <div id="pruef-ergebnis" role="status" aria-live="polite"></div>
    <p class="leise klein-text">Hinweis: Der Prüfcode ist ein einfacher Schutz gegen nachträglich veränderte Nachweise, aber keine fälschungssichere Prüfung. Dafür bräuchte es Konten auf einem Server.</p>
  `, 'Nachweis prüfen');
}

app.addEventListener('submit', async (e) => {
  const form = e.target.closest('form[data-form]');
  if (!form) return;
  e.preventDefault();
  const daten = new FormData(form);

  if (form.dataset.form === 'name') {
    const name = String(daten.get('name') || '').trim();
    if (!name) return;
    fortschritt.setzeName(name);
    zeigeNachweis(finde(form.dataset.modul));
  }

  if (form.dataset.form === 'pruefen') {
    const erwartet = await pruefcode(daten.get('name'), daten.get('modul'), daten.get('datum'), Number(daten.get('prozent')));
    const passt = normalisiereCode(erwartet) === normalisiereCode(daten.get('code'));
    const ziel = document.getElementById('pruef-ergebnis');
    ziel.innerHTML = passt
      ? '<div class="rueckmeldung ok"><strong>✓ Prüfcode passt</strong><p>Die Angaben stimmen mit dem Code überein.</p></div>'
      : '<div class="rueckmeldung nein"><strong>✗ Prüfcode passt nicht</strong><p>Bitte Name, Modul, Datum und Ergebnis genau so eingeben, wie sie auf dem Nachweis stehen.</p></div>';
    ziel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

// ---------- Klicks ----------

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-aktion]');
  if (!el) return;

  switch (el.dataset.aktion) {
    case 'gelesen':
      fortschritt.alsGelesen(el.dataset.modul, el.dataset.lektion);
      sichereSpeicher();
      break; // der Link führt danach normal weiter
    case 'hinweis-ok':
      try { localStorage.setItem(HINWEIS_SCHLUESSEL, '1'); } catch { /* egal */ }
      document.getElementById('speicher-hinweis')?.remove();
      break;
    case 'antwort':
      quiz.auswahl = Number(el.dataset.index);
      zeigeFrage();
      app.querySelector(`[data-index="${quiz.auswahl}"]`)?.focus();
      break;
    case 'pruefen': {
      quiz.geprueft = true;
      const f = quiz.fragen[quiz.nr];
      if (f.antworten[quiz.auswahl].richtig) quiz.richtige++;
      else quiz.fehler.push(f);
      zeigeFrage();
      app.querySelector('[data-aktion="naechste"]')?.focus();
      break;
    }
    case 'naechste':
      if (quiz.nr === quiz.fragen.length - 1) {
        zeigeErgebnis();
      } else {
        quiz.nr++;
        quiz.auswahl = null;
        quiz.geprueft = false;
        zeigeFrage();
      }
      break;
    case 'quiz-neu':
      starteQuiz(quiz.modul);
      break;
    case 'tagesfrage':
      beantworteTagesfrage(Number(el.dataset.index));
      break;
    case 'begriff':
      zeigeBegriff(el.dataset.begriff, el);
      break;
    case 'buchstabe':
      e.preventDefault();
      document.getElementById(`buchstabe-${el.dataset.buchstabe}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;
    case 'gespraech-wahl':
      waehleAntwort(Number(el.dataset.index));
      break;
    case 'gespraech-neu':
      starteGespraech(gespraech.g);
      break;
    case 'nachweis-drucken':
      window.print();
      break;
    case 'nachweis-name':
      zeigeNachweis(finde(el.dataset.modul), true);
      break;
    case 'zuruecksetzen':
      if (confirm('Den gesamten Lernfortschritt auf diesem Gerät löschen? Damit verschwinden auch deine Nachweise.')) {
        fortschritt.zuruecksetzen();
        zeigeStart();
      }
      break;
  }
});

// ---------- Navigation ----------

function navigiere() {
  const teile = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (teile[0] === 'pruefen') return zeigePruefen();
  if (teile[0] === 'gipfelbuch') return zeigeGipfelbuch();
  if (teile[0] === 'glossar') return zeigeGlossar(teile[1]);
  if (teile[0] === 'gespraech') {
    const g = gespraeche.find((x) => x.id === teile[1]);
    if (g) return starteGespraech(g);
  }
  if (teile[0] === 'nachweis' && finde(teile[1])) return zeigeNachweis(finde(teile[1]));

  const m = teile[0] === 'modul' ? finde(teile[1]) : null;

  if (!m) return zeigeStart();
  if (teile[2] === 'quiz') {
    return fortschritt.modulStand(m).quizFrei ? starteQuiz(m) : zeigeGesperrt(m);
  }
  if (teile[2] === 'lektion') {
    const i = m.lektionen.findIndex((l) => l.id === teile[3]);
    if (i >= 0) return zeigeLektion(m, i);
  }
  return zeigeModul(m);
}

window.addEventListener('hashchange', navigiere);
document.getElementById('topo-hintergrund').innerHTML = topoSvg({ seed: 7, klasse: 'topo' });
navigiere();

// ---------- Offline und Installation ----------

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((err) => console.warn('Offline-Modus nicht verfügbar:', err));
}

const offlineHinweis = document.getElementById('offline');
const aktualisiereOnline = () => { offlineHinweis.hidden = navigator.onLine; };
window.addEventListener('online', aktualisiereOnline);
window.addEventListener('offline', aktualisiereOnline);
aktualisiereOnline();

// ---------- Dauerhafter Speicher ----------
// Bittet den Browser, die Daten der App nicht automatisch aufzuräumen.
// Chrome entscheidet selbst (bei installierten Apps meist ja), Firefox fragt
// eventuell nach. Deshalb erst nach einer Aktion des Nutzers anfragen.

let speicherAngefragt = false;
function sichereSpeicher() {
  if (speicherAngefragt || !navigator.storage?.persist) return;
  speicherAngefragt = true;
  navigator.storage.persisted()
    .then((schon) => schon || navigator.storage.persist())
    .catch(() => { /* nicht unterstützt */ });
}
if (istInstalliert()) sichereSpeicher();
window.addEventListener('appinstalled', sichereSpeicher);

// ---------- Farbschema (automatisch, hell, dunkel) ----------

const THEMA_SCHLUESSEL = 'outdoor-akademie:thema';
const themaKnopf = document.getElementById('thema');
const themen = ['auto', 'light', 'dark'];
const themaInfo = { auto: ['◐', 'automatisch'], light: ['☀', 'hell'], dark: ['☾', 'dunkel'] };
let thema = document.documentElement.dataset.theme || 'auto';

function setzeThema(neu) {
  thema = neu;
  if (neu === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = neu;
  try {
    if (neu === 'auto') localStorage.removeItem(THEMA_SCHLUESSEL);
    else localStorage.setItem(THEMA_SCHLUESSEL, neu);
  } catch { /* nicht speicherbar, gilt dann nur bis zum Neuladen */ }
  const [symbol, name] = themaInfo[neu];
  themaKnopf.textContent = symbol;
  themaKnopf.title = `Farbschema: ${name}`;
  themaKnopf.setAttribute('aria-label', `Farbschema: ${name}. Zum Wechseln tippen.`);
}
setzeThema(thema);
themaKnopf.addEventListener('click', () => setzeThema(themen[(themen.indexOf(thema) + 1) % themen.length]));

let installAnfrage = null;
const installKnopf = document.getElementById('installieren');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installAnfrage = e;
  installKnopf.hidden = false;
});
installKnopf.addEventListener('click', async () => {
  if (!installAnfrage) return;
  installAnfrage.prompt();
  await installAnfrage.userChoice;
  installAnfrage = null;
  installKnopf.hidden = true;
});
