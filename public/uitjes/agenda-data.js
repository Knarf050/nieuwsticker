/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Vrijdag 25 december 2026 — Eerste Kerstdag',
  updatedAt: '25-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '11:30 & 15:00', title: 'Groot Kerstcircus', loc: 'Malieveld', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Madurodam — winterse miniatuurwerelden', loc: 'Madurodam', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vandaag', title: 'Ashton Brothers Kerstcircus', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: '09:00–18:00', title: 'Schaatsbaan Rotterdam', loc: 'Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'opent vandaag', title: 'Archeon — Vier de Winter', loc: 'Alphen aan den Rijn', tag: 'Familie', highlight: true },
        { time: '12:00–17:00', title: 'Drijvende IJsbaan', loc: 'Leiden', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'rallytakesthetrain.com — kerst met kinderen Den Haag', url: 'https://www.rallytakesthetrain.com/christmas-events/kerst-met-kinderen-den-haag' },
    { label: 'uitrotterdam.com — kerst Rotterdam', url: 'https://uitrotterdam.com/kerst/' },
    { label: 'uitzinnig.nl — eerste kerstdag', url: 'https://www.uitzinnig.nl/thema/264-wat-te-doen-op-eerste-kerstdag-2026-bekijk-alle-dagje-uit-tips.aspx' },
  ],
};
