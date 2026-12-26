/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zaterdag 26 december 2026 — Tweede Kerstdag',
  updatedAt: '26-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'vandaag', title: 'Holland Opera — jeugdopera Pinokkio', loc: 'De Veerensmederij', tag: 'Familie', highlight: true },
        { time: '10:30 & 13:30', title: 'Familieworkshop — schilder een kerststilleven', loc: 'Mauritshuis', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vandaag', title: 'De Kerstman komt langs', loc: 'Euromast', tag: 'Familie', highlight: true },
        { time: '10:00–17:00', title: 'Kerstspeurtocht en knutselactiviteit', loc: 'Maritiem Museum Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'vandaag', title: 'Kersttramrit — RTM', loc: 'Ouddorp', tag: 'Familie', highlight: true },
        { time: 'gratis', title: 'Robotfoto-expositie', loc: 'Huis van Delft', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'kidsproof.nl — Den Haag tweede kerstdag', url: 'https://www.kidsproof.nl/denhaag/blog/tweede-kerstdag-uitjes-met-kinderen/' },
    { label: 'kidsproof.nl — Rotterdam tweede kerstdag', url: 'https://www.kidsproof.nl/rotterdam/blog/tweede-kerstdag-uitjes-met-kinderen/' },
    { label: 'toerismeinfo.nl — kerstvakantie', url: 'https://toerismeinfo.nl/evenementen/kerstvakantie/' },
  ],
};
