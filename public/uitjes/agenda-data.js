/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Donderdag 10 december 2026',
  updatedAt: '10-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'opent vandaag (t/m 3 jan)', title: 'Cirque du Soleil — \'Twas the Night Before...', loc: 'World Forum', tag: 'Familie', highlight: true },
        { time: 'winterse activiteit', title: 'Kinderactiviteit in het Haagse Bos', loc: 'Haagse Bos', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '10 t/m 14 dec', title: 'The Pianoman Live', loc: 'Ahoy', tag: 'Show', highlight: true },
        { time: 'opent vandaag (t/m 28 feb)', title: 'Winterwijck — schaatsen en winterspelen', loc: 'Plaswijckpark', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'opent vandaag (t/m 3 jan)', title: 'Dordtse Decemberdagen — verlichte binnenstad', loc: 'Dordrecht', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Kabouterpad', loc: 'Bentwoud, Benthuizen', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'thehagueonline.com — 2026 Calendar', url: 'https://thehagueonline.com/2026-calendar/' },
    { label: 'trekrond.nl — Rotterdam', url: 'https://trekrond.nl/plaats/zuid-holland/rotterdam/' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/zoeken/10-december-2026' },
  ],
};
