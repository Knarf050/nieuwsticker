/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Donderdag 17 december 2026',
  updatedAt: '17-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'avond, gratis', title: 'Verlichte boten', loc: 'Tweede Haven, Scheveningen', tag: 'Familie', highlight: true },
        { time: '19:30', title: 'Cirque du Soleil — \'Twas the Night Before...', loc: 'World Forum', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vanavond', title: 'The Lord of the Rings: The Fellowship of the Ring in Concert', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Maritiem Museum Rotterdam', loc: 'Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'heropent vandaag (t/m 20 dec)', title: 'Kerstmarkt Hooglandse Kerkgracht', loc: 'Leiden', tag: 'Familie', highlight: true },
        { time: 'vandaag', title: 'Nederlandse Modelspoordagen', loc: 'Broodfabriek, Rijswijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'uitzinnig.nl — Zuid-Holland kerstvakantie', url: 'https://www.uitzinnig.nl/zuid-holland/kerstvakantie.aspx' },
    { label: 'podiuminfo.nl — Rotterdam', url: 'https://www.podiuminfo.nl/concertagenda/2026/12/17/' },
    { label: 'dagjeweg.nl — Zuid-Holland 17 december', url: 'https://www.dagjeweg.nl/kalender/17-december-2026' },
  ],
};
