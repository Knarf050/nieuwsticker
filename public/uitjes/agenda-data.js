/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Vrijdag 11 december 2026',
  updatedAt: '11-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'avond', title: 'Dining on Ice — schaatsshow, eten & live muziek', loc: 'World Forum', tag: 'Familie', highlight: true },
        { time: '11 & 12 dec', title: 'Lichtjesavonden — beklim de Haagse Toren', loc: 'Haagse Toren', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '11 & 12 dec', title: 'Studio 100 Singalong', loc: 'Symphony', tag: 'Familie', highlight: true },
        { time: 'vanavond', title: 'Kerstconcert Corps d\'Esprit', loc: 'Grote Kerk Overschie', tag: 'Concert' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: '11:00–22:00', title: 'Gouda bij Kaarslicht — Goudse Glazen uitgelicht', loc: 'Gouda', tag: 'Familie', highlight: true },
        { time: 'vandaag', title: 'Dickens Feest', loc: 'Oud Rijswijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'haagsallerlei.nl — Royal Winter Den Haag', url: 'https://haagsallerlei.nl/agenda-royal-winter-den-haag/' },
    { label: 'ahoyexclusive.nl — agenda', url: 'https://www.ahoyexclusive.nl/agenda' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/evenementen' },
  ],
};
