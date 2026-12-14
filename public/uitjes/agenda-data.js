/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Maandag 14 december 2026',
  updatedAt: '14-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '20:00', title: 'Celtic Steps — An Irish Christmas', loc: 'AFAS Circustheater', tag: 'Familie', highlight: true },
        { time: '19:00, vrije inloop', title: 'Meet4Music Kerst Sing Along', loc: 'Amare', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vanavond', title: 'Kaarsjesavond', loc: 'Historisch Delfshaven', tag: 'Familie', highlight: true },
        { time: '20:00', title: 'A Christmas Carol — Nederlands Douane Orkest', loc: 'Theater Zuidplein', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Drijvende IJsbaan', loc: 'Stadhuisplein, Leiden', tag: 'Familie', highlight: true },
        { time: 'laatste dag (13 & 14 dec)', title: 'Keukenhof in kerstsferen', loc: 'Lisse', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'haagsallerlei.nl — Royal Winter Den Haag', url: 'https://haagsallerlei.nl/agenda-royal-winter-den-haag/' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/ontdek/theater-in-rotterdam/' },
    { label: 'dagjeweg.nl — bezienswaardigheden', url: 'https://www.dagjeweg.nl/kalender/bezienswaardigheden/14-december-2026' },
  ],
};
