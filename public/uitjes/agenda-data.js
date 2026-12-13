/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zondag 13 december 2026',
  updatedAt: '13-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '13:00–17:00', title: 'Winter Wonder Kijkduin', loc: 'Kijkduin', tag: 'Familie', highlight: true },
        { time: '11:30, 15:30 & 16:00', title: 'Cirque du Soleil — \'Twas the Night Before...', loc: 'World Forum', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'hele dag', title: 'Diergaarde Blijdorp', loc: 'Rotterdam Zoo', tag: 'Familie', highlight: true },
        { time: '10:00–17:00', title: 'Groene Kerstmarkt', loc: 'Trompenburg', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'laatste dag (t/m 13 dec)', title: 'Dordtse kerstmarkt', loc: 'Dordrecht', tag: 'Familie', highlight: true },
        { time: '10:00–18:30', title: 'Midwinter Fair — winters fantasyfestival', loc: 'Archeon, Alphen aan den Rijn', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'denhaag.com — agenda', url: 'https://denhaag.com/en/calendar' },
    { label: 'dagjeweg.nl — Rotterdam 13 december', url: 'https://www.dagjeweg.nl/kalender/rotterdam/13-december-2026' },
    { label: 'uitzinnig.nl — Zuid-Holland december', url: 'https://www.uitzinnig.nl/evenement/12/zuid-holland.aspx?m=0' },
  ],
};
