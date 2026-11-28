// Liste aller Lernmodule. Neues Modul: Datei in diesem Ordner anlegen,
// hier importieren und in die Liste eintragen (Reihenfolge = Anzeige).
// Außerdem den Dateinamen in sw.js bei DATEIEN eintragen.

import wanderschuhe from './wanderschuhe.js';
import regenjacken from './regenjacken.js';
import rucksaecke from './rucksaecke.js';
import schlafsaecke from './schlafsaecke.js';
import schlafmatten from './schlafmatten.js';
import kocher from './kocher.js';
import baselayer from './baselayer.js';
import insektenschutz from './insektenschutz.js';
import winterjacken from './winterjacken.js';
import regenhosen from './regenhosen.js';
import radtaschen from './radtaschen.js';

// Gruppen auf der Startseite. farbe: 'gruen' oder 'orange' (Farbe der Symbole)
export const gruppen = [
  { titel: 'Bekleidung', farbe: 'gruen', module: [wanderschuhe, regenjacken, regenhosen, winterjacken, baselayer, insektenschutz] },
  { titel: 'Ausrüstung', farbe: 'orange', module: [rucksaecke, schlafsaecke, schlafmatten, kocher, radtaschen] },
];

export const alleModule = gruppen.flatMap((g) => g.module);
