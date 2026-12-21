/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Maandag 21 december 2026',
  updatedAt: '21-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'dagelijks geopend', title: 'Groot Kerstcircus', loc: 'Malieveld', tag: 'Familie', highlight: true },
        { time: '12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '20:00–22:00', title: '3JS Christmas Show', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: '10:00–23:00 (t/m 30 dec)', title: 'Winter Wonderland', loc: 'Rotterdam Ahoy', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Space Expo — alles over ruimtevaart', loc: 'Noordwijk', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Wereldmuseum', loc: 'Leiden', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'dagjeweg.nl — Den Haag', url: 'https://www.dagjeweg.nl/kalender/den-haag/21-december-2026' },
    { label: 'songkick.com — Rotterdam', url: 'https://www.songkick.com/metro-areas/31405-netherlands-rotterdam' },
    { label: 'dagjeweg.nl — Zuid-Holland kinderen', url: 'https://www.dagjeweg.nl/zuid-holland/kinderen/26-mei-2025' },
  ],
};
