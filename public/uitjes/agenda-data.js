/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Woensdag 9 december 2026',
  updatedAt: '09-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'winterse middag', title: 'Festival Laakse Lichtjes', loc: 'Bibliotheek Laakkwartier', tag: 'Familie', highlight: true },
        { time: '12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'doorlopend', title: 'Winterfeest op Zuid — schaatsen en winterpret', loc: 'Rotterdam-Zuid', tag: 'Familie', highlight: true },
        { time: '15:00–17:00', title: 'Kinder Wijkatelier — cadeaus inpakken', loc: 'Dokhuis', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '18:00–22:00', title: 'Winterfair Caribbean Corner', loc: 'Zoetermeer', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Kerstboom uitgraven', loc: 'Kasteel Duivenvoorde, Voorschoten', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'bibliotheekdenhaag.nl — activiteiten', url: 'https://www.bibliotheekdenhaag.nl/activiteiten/activiteiten.html' },
    { label: 'dagjeweg.nl — Rotterdam', url: 'https://www.dagjeweg.nl/kalender/rotterdam/historie/9-december-2026' },
    { label: 'marktenmeer.nl — Winterfair Zoetermeer', url: 'https://marktenmeer.nl/markt/winterfair-caribbean-corner-9-december-2026/' },
  ],
};
