/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Maandag 7 december 2026',
  updatedAt: '07-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'opent vandaag, 07:00–19:00 (t/m 6 jan)', title: 'Levende kerststal', loc: 'Atrium Den Haag', tag: 'Familie', highlight: true },
        { time: '12:30', title: 'Lunchconcert — winnaars Prinses Christina Concours', loc: 'Amare, Nieuwe Kerk', tag: 'Concert' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'doorlopend', title: 'Adventure City — klimparcours en touwbruggen', loc: 'Rotterdam', tag: 'Familie', highlight: true },
        { time: 'vanavond', title: 'Jochem Myjer — cabaret', loc: 'Nieuwe Luxor Theater', tag: 'Theater' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Vermeer Centrum Delft', loc: 'Delft', tag: 'Expositie', highlight: true },
        { time: 'doorlopend (t/m 31 dec)', title: 'Royal Delft Museum — tentoonstelling', loc: 'Delft', tag: 'Expositie' },
      ],
    },
  ],
  sources: [
    { label: 'dagjeweg.nl — Den Haag', url: 'https://www.dagjeweg.nl/zoeken/den-haag/7-december-2024' },
    { label: 'podiuminfo.nl — Rotterdam', url: 'https://www.podiuminfo.nl/concertagenda/zuid-holland/rotterdam/' },
    { label: 'dagjeweg.nl — Delft', url: 'https://www.dagjeweg.nl/zoeken/delft/7-december-2025' },
  ],
};
