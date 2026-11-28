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

export const alleModule = [
  wanderschuhe,
  regenjacken,
  baselayer,
  insektenschutz,
  rucksaecke,
  schlafsaecke,
  schlafmatten,
  kocher,
];
