/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Dinsdag 29 december 2026',
  updatedAt: '29-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'doorlopend', title: 'Racesimulator en pitstopchallenge', loc: 'Madurodam', tag: 'Familie', highlight: true },
        { time: '11:00–16:00', title: 'Dier boetseren — workshop in de Tuinzaal', loc: 'Kunstmuseum Den Haag', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '11:30', title: 'Ontdekkingstocht — winterslaap en trek van dieren', loc: 'Natuurhistorisch Museum Rotterdam', tag: 'Familie', highlight: true },
        { time: '14:30', title: 'Efteling vertelt... Baron 1898', loc: 'Nieuwe Luxor', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '14:00', title: 'LEGO-bouwdag', loc: 'Theater Concordia, Haastrecht', tag: 'Familie', highlight: true },
        { time: 'doorlopend, t/m 4 januari', title: 'Rijksmuseum Boerhaave — hoe bepalen we wat waar is?', loc: 'Leiden', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'showradar.nl — agenda Den Haag', url: 'https://showradar.nl/agenda/den-haag/2026-12' },
    { label: 'dagjeweg.nl — Rotterdam', url: 'https://www.dagjeweg.nl/kalender/rotterdam/29-december-2026' },
    { label: 'dagjeweg.nl — Leiden', url: 'https://www.dagjeweg.nl/kalender/leiden/29-december-2026' },
  ],
};
