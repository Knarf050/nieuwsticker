/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zondag 27 december 2026',
  updatedAt: '27-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '14:30', title: 'De Sneeuwkoningin', loc: 'Amare', tag: 'Familie', highlight: true },
        { time: '11:00–16:00', title: 'Mode ontwerpen in Delfts blauw — workshop', loc: 'Kunstmuseum Den Haag', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '12:30 & 15:00', title: 'Woezel en Pip — Tovertuinfeest', loc: 'Theater Zuidplein', tag: 'Familie', highlight: true },
        { time: 'avond', title: 'Rotterdam Night Walk — verlichte winterwandeling', loc: 'Plein 1940', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Grootste kerststal van Leiden', loc: 'Leiden', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Rijksmuseum van Oudheden — mummies en farao\'s', loc: 'Leiden', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'allevents.in — Den Haag', url: 'https://allevents.in/the-hague' },
    { label: 'rotterdamnightwalk.nl', url: 'https://rotterdamnightwalk.nl/' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/zoeken/zuid-holland/27-december-2026' },
  ],
};
