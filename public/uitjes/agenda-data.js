/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Woensdag 16 december 2026',
  updatedAt: '16-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '09:30', title: 'Ukkieconcert 1+', loc: 'Den Haag', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Museum Panorama Mesdag', loc: 'Den Haag', tag: 'Expositie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '13:30', title: 'NEMO Science Tour', loc: 'Bibliotheek Delfshaven', tag: 'Familie', highlight: true },
        { time: 'ca. 2 uur', title: 'Winterwandeling met spel', loc: 'Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'opent vandaag', title: 'Goudse IJsbaan', loc: 'Gouda', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'SilverDome — indoor schaatsen', loc: 'Zoetermeer', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'oazis.app — Den Haag', url: 'https://oazis.app/en/event/ukkieconcert-1-den-haag-2026-12-16' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/agenda/' },
    { label: 'dagjeweg.nl — kerstvakantie Zuid-Holland', url: 'https://www.uitzinnig.nl/zuid-holland/kerstvakantie.aspx' },
  ],
};
