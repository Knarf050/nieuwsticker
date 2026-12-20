/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zondag 20 december 2026',
  updatedAt: '20-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'laatste dag (t/m 20 dec), gratis', title: 'Snowfest The Hague', loc: 'Koekamp', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Cool Event — schaatsbaan', loc: 'Kurhausplein, Scheveningen', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'opent vandaag (t/m 30 dec)', title: 'Winter Wonderland', loc: 'Rotterdam', tag: 'Familie', highlight: true },
        { time: 'vandaag', title: 'Holiday pop-up market', loc: 'Museum Rotterdam Het Steiger', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Archeon viert de winter', loc: 'Alphen aan den Rijn', tag: 'Familie', highlight: true },
        { time: '4,8, 6 of 10 km', title: 'Erwtensoepwandeling', loc: 'Noordwijk aan Zee', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'evenitto.com — Den Haag december', url: 'https://evenitto.com/nl/en/blog/den-haag-december-2026' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/agenda/' },
    { label: 'toerismeinfo.nl — kerstvakantie', url: 'https://toerismeinfo.nl/evenementen/kerstvakantie/' },
  ],
};
