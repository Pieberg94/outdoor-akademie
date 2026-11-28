// Hauptlogik der App: Seiten anzeigen, Quiz steuern, Offline-Modus starten.

import { alleModule } from '../inhalte/index.js';
import { textZuHtml, esc } from './text.js';
import * as fortschritt from './fortschritt.js';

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

function zeigeStart() {
  const staende = alleModule.map((m) => fortschritt.modulStand(m));
  const gesamt = staende.reduce((s, x) => s + x.anteil, 0) / (alleModule.length || 1);
  const bestanden = staende.filter((s) => s.bestanden).length;

  const karten = alleModule.map((m, i) => {
    const s = staende[i];
    const quizInfo = s.bestanden
      ? '<span class="pill ok">Quiz bestanden</span>'
      : s.besteQuote != null ? `<span class="pill">Quiz: ${prozent(s.besteQuote)}</span>`
        : s.quizFrei ? '<span class="pill">Quiz frei</span>' : '<span class="pill leise-pill">🔒 Quiz</span>';
    return `
      <a class="karte" href="#/modul/${m.id}">
        <div class="karte-kopf">
          <span class="symbol" aria-hidden="true">${m.symbol}</span>
          <div>
            <h2>${esc(m.titel)}</h2>
            <p class="leise">${esc(m.kurz)}</p>
          </div>
        </div>
        ${balken(s.anteil, `Fortschritt ${m.titel}`)}
        <div class="meta">
          <span>${s.gelesen} von ${s.lektionen} Lektionen</span>
          ${quizInfo}
          ${m.status ? `<span class="pill warn">${esc(m.status)}</span>` : ''}
        </div>
      </a>`;
  }).join('');

  zeige(`
    <section class="begruessung">
      <h1>Fachwissen für die Beratung</h1>
      <p class="leise">Kurze Lektionen und ein Quiz pro Thema. Dein Fortschritt wird auf diesem Gerät gespeichert.</p>
      <div class="gesamt">
        ${balken(gesamt, 'Gesamtfortschritt')}
        <div class="meta"><span>Gesamt: ${prozent(gesamt)}</span><span>${bestanden} von ${alleModule.length} Quiz bestanden</span></div>
      </div>
    </section>
    ${karten}
    <footer class="fuss">
      <p class="leise klein-text">Die Inhalte sind ein Entwurf und noch nicht fachlich geprüft.</p>
      <button class="knopf zweit klein" type="button" data-aktion="zuruecksetzen">Fortschritt zurücksetzen</button>
    </footer>
  `);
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
    ${s.quizFrei ? `
    <div class="karte">
      <h2>Quiz</h2>
      <p class="leise">${fragenProDurchgang(m)} Fragen${m.quiz.length > fragenProDurchgang(m)
        ? `, jedes Mal neu gemischt aus ${m.quiz.length}` : ''} · bestanden ab ${prozent(fortschritt.BESTEHEN_AB)}</p>
      <div class="meta" style="margin:0 0 14px">${quizStatus}</div>
      <a class="knopf breit" href="#/modul/${m.id}/quiz">${s.besteQuote != null ? 'Quiz wiederholen' : 'Quiz starten'}</a>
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
    </div>
    ${rueckblick}
    <div class="knopfreihe">
      <a class="knopf zweit" href="#/modul/${m.id}">Zum Modul</a>
      <button type="button" class="knopf" data-aktion="quiz-neu">Nochmal versuchen</button>
    </div>
  `, `Ergebnis: ${m.titel}`);
}

// ---------- Klicks ----------

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-aktion]');
  if (!el) return;

  switch (el.dataset.aktion) {
    case 'gelesen':
      fortschritt.alsGelesen(el.dataset.modul, el.dataset.lektion);
      break; // der Link führt danach normal weiter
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
    case 'zuruecksetzen':
      if (confirm('Den gesamten Lernfortschritt auf diesem Gerät löschen?')) {
        fortschritt.zuruecksetzen();
        zeigeStart();
      }
      break;
  }
});

// ---------- Navigation ----------

function navigiere() {
  const teile = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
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
