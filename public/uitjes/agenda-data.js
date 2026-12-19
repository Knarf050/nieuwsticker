/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zaterdag 19 december 2026',
  updatedAt: '19-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'vanaf 12:00', title: 'Dickens Festival', loc: 'Het Loosduins Montmartre', tag: 'Familie', highlight: true },
        { time: '14:00', title: 'Atlantikwallmuseum — winteropenstelling', loc: 'Kijkduin', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vandaag', title: 'Ashton Brothers Kerstcircus', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Winterspeurtocht langs Erasmusbrug en Markthal', loc: 'Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'laatste dag (t/m 19 dec)', title: 'Winterlicht — lichtkunstfestival', loc: 'Julianapark, Schiedam', tag: 'Familie', highlight: true },
        { time: 'vanavond', title: 'Lichtjesavond', loc: 'Stellendam', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'allevents.in — Den Haag', url: 'https://allevents.in/the-hague/christmas--december' },
    { label: 'uitrotterdam.com — kerst Rotterdam', url: 'https://uitrotterdam.com/kerst/' },
    { label: 'dagjeweg.nl — Zuid-Holland feesten', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/feesten' },
  ],
};
