/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Dinsdag 22 december 2026',
  updatedAt: '22-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'vandaag', title: 'Madurodam — winterprogramma', loc: 'Madurodam', tag: 'Familie', highlight: true },
        { time: 'gratis, ruim 60 boten', title: 'Lichtjesroute', loc: 'Tweede Haven, Scheveningen', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '15:30–17:00', title: 'Ashton Brothers Kerstcircus — Part III', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: '10:00–17:00', title: 'Kerstvakantieprogramma', loc: 'Kunsthal Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'avondwandeling', title: 'Archeon — lichtshows en vuurshow', loc: 'Alphen aan den Rijn', tag: 'Familie', highlight: true },
        { time: 'vanaf 7 jaar', title: 'Knutselactiviteiten — kerstboomhanger of dromenvanger', loc: 'Rijksmuseum van Oudheden, Leiden', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'dagjeweg.nl — Den Haag', url: 'https://www.dagjeweg.nl/kalender/den-haag/22-december-2026' },
    { label: 'uitagendarotterdam.nl — kerst in Rotterdam', url: 'https://www.uitagendarotterdam.nl/ontdek/kerst-in-rotterdam/' },
    { label: 'dagjeweg.nl — Leiden', url: 'https://www.dagjeweg.nl/kalender/leiden/22-december-2026' },
  ],
};
