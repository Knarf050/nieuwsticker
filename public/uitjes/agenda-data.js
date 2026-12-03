/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Donderdag 3 december 2026',
  updatedAt: '03-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'opent vandaag, 12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie', highlight: true },
        { time: '19:15', title: 'Prathibha: Talent Unveiled — ballet', loc: 'Korzo', tag: 'Theater' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'doorlopend (t/m 5 dec)', title: 'WielerZesdaagse Rotterdam', loc: 'Ahoy', tag: 'Sport', highlight: true },
        { time: 'laatste dag', title: 'IN THE BRAIN — Shechter II', loc: 'TR25 Schouwburg', tag: 'Theater' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '10:30–16:30', title: 'Kinderdijk — molens (t/m 31 dec)', loc: 'Kinderdijk', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'TU Delft Science Centre', loc: 'Delft — techniekstudio\'s voor kinderen', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'thehagueonline.com — 2026 Calendar', url: 'https://thehagueonline.com/2026-calendar/' },
    { label: 'rotterdam.info — agenda', url: 'https://www.rotterdam.info/en/visit/finder-events' },
    { label: 'parkvergelijker.nl — kerstmarkten Zuid-Holland', url: 'https://www.parkvergelijker.nl/blog/leukste-kerstmarkten-zuid-holland' },
  ],
};
