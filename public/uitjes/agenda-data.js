/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Woensdag 2 december 2026',
  updatedAt: '02-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '20:15', title: 'Música Callada — klassiek concert', loc: 'Amare, Nieuwe Kerk', tag: 'Concert', highlight: true },
        { time: '20:00', title: 'Rogier Bak — stand-up', loc: 'Diligentia', tag: 'Comedy' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '13:00–15:00', title: 'Code Tour Rotterdam — voor kinderen 8-14 jaar', loc: 'Centrale Bibliotheek', tag: 'Familie', highlight: true },
        { time: '19:00', title: 'WielerZesdaagse — wedstrijdavond', loc: 'Ahoy', tag: 'Sport' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'laatste dag', title: 'Huis van Sinterklaas', loc: 'Leiden', tag: 'Familie', highlight: true },
        { time: '10:30–16:30', title: 'Kinderdijk — molens (t/m 31 dec)', loc: 'Kinderdijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'denhaag.com — agenda', url: 'https://denhaag.com/en/calendar' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/agenda/' },
    { label: 'dagjeweg.nl — Zuid-Holland bezienswaardigheden', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/bezienswaardigheden' },
  ],
};
