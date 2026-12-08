/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Dinsdag 8 december 2026',
  updatedAt: '08-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'doorlopend', title: 'Beleving aan Zee', loc: 'Scheveningen', tag: 'Familie', highlight: true },
        { time: '20:00', title: 'Den Haag LachtCabaret', loc: 'Theater Dakota', tag: 'Comedy' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vanavond', title: 'Nusantara Beat — concert', loc: 'BIRD', tag: 'Concert', highlight: true },
        { time: 'middag', title: 'Dansactiviteit', loc: 'Centrale Bibliotheek', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '16:00–22:00', title: 'Lichtjesavond & Lichtjesmarkt', loc: 'Delft', tag: 'Familie', highlight: true },
        { time: '10:30–16:30', title: 'Kinderdijk — molens (t/m 31 dec)', loc: 'Kinderdijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'dagjeweg.nl — Den Haag 8 december', url: 'https://www.dagjeweg.nl/kalender/den-haag/8-december-2026?page=6' },
    { label: 'podiuminfo.nl — Rotterdam', url: 'https://www.podiuminfo.nl/concertagenda/zuid-holland/rotterdam/' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/zuid-holland/kinderen/8-december-2024' },
  ],
};
