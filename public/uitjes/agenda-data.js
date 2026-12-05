/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zaterdag 5 december 2026',
  updatedAt: '05-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'hele dag', title: 'Dansen met Pieten, kruidnoten bakken & Sinterklaas ontmoeten', loc: '\'t Geertje', tag: 'Familie', highlight: true },
        { time: '09:00', title: 'Sinterklaaseditie parkrun', loc: 'Zuiderpark', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '11:00, 13:00 & 15:00', title: 'Sinterklaas in Walhalla: Sint Salabim!', loc: 'Walhalla', tag: 'Familie', highlight: true },
        { time: 't/m 6 dec', title: 'Pietenspeurtocht', loc: 'Het Park & Kralingse Bos', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Archeon — De Stad van Sint', loc: 'Alphen aan den Rijn', tag: 'Familie', highlight: true },
        { time: 'laatste dag', title: 'Sinterklaas slaapt in het museum', loc: 'Nederlands Zilvermuseum, Schoonhoven', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'kidsproof.nl — Den Haag sinterklaas', url: 'https://www.kidsproof.nl/denhaag/uitjes/sinterklaas/' },
    { label: 'dagjeweg.nl — Rotterdam 5 december', url: 'https://www.dagjeweg.nl/kalender/rotterdam/5-december-2026' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/zoeken/5-december-2025' },
  ],
};
