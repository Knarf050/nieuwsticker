/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Woensdag 23 december 2026',
  updatedAt: '23-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'laatste dag, 12:00–21:00', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie', highlight: true },
        { time: 'doorlopend (t/m 6 jan)', title: 'Kerststallen uit de hele wereld', loc: 'Atrium Den Haag', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '10:00–23:00, met Tino Martin', title: 'Winter Wonderland', loc: 'Rotterdam Ahoy', tag: 'Familie', highlight: true },
        { time: '12:00–15:00', title: 'Rotown\'s Kinderdisco', loc: 'Rotown', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '11:00–16:00', title: 'Portlantis — kerstdecoraties van klei maken', loc: 'Maasvlakte', tag: 'Familie', highlight: true },
        { time: 'vandaag', title: 'Winter in de Imkerij', loc: 'Ouddorp', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'haagsallerlei.nl — Royal Winter Den Haag', url: 'https://haagsallerlei.nl/agenda-royal-winter-den-haag/' },
    { label: 'uitagendarotterdam.nl — Winter Wonderland', url: 'https://www.uitagendarotterdam.nl/agenda/winter-wonderland-rotterdam/' },
    { label: 'toerismeinfo.nl — kerstvakantie', url: 'https://toerismeinfo.nl/evenementen/kerstvakantie/' },
  ],
};
