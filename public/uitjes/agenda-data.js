/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zaterdag 12 december 2026',
  updatedAt: '12-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'vanaf 12:00', title: 'Winter Weimarkt', loc: 'Weimarstraat', tag: 'Familie', highlight: true },
        { time: 'middag', title: 'Kerstconcert Ciconia', loc: 'Nieuwe Kerk', tag: 'Concert' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'doorlopend (t/m 28 feb)', title: 'Winterwijck — schaatsen en winterspelen', loc: 'Plaswijckpark', tag: 'Familie', highlight: true },
        { time: '17:00–20:00', title: 'RotiCruise — dinnercruise', loc: 'Rotterdam', tag: 'Culinair' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'hele dag', title: 'Dickens Festijn — straattoneel, kerstmarkt & kinderactiviteiten', loc: 'Schiedam', tag: 'Familie', highlight: true },
        { time: '10:00–21:00', title: 'Midwinter Fair — winters fantasyfestival', loc: 'Archeon, Alphen aan den Rijn', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'allevents.in — Den Haag', url: 'https://allevents.in/the-hague/christmas--december' },
    { label: 'dagjeweg.nl — Rotterdam 12 december', url: 'https://www.dagjeweg.nl/kalender/rotterdam/12-december-2026' },
    { label: 'dagjeweg.nl — Zuid-Holland kinderen', url: 'https://www.dagjeweg.nl/zuid-holland/kinderen/12-december-2024' },
  ],
};
