/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Maandag 28 december 2026',
  updatedAt: '28-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '14:00', title: 'Mees Kees — De Husselrace', loc: 'AFAS Circustheater', tag: 'Familie', highlight: true },
        { time: '14:00 & 19:30, laatste keer', title: 'De Sneeuwkoningin', loc: 'Amare', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '14:00–16:00', title: 'Pietje Bell', loc: 'Jeugdtheater Hofplein', tag: 'Familie', highlight: true },
        { time: '10:00–17:00', title: 'Kerstvakantieprogramma', loc: 'Kunsthal Rotterdam', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'CORPUS — reis door het menselijk lichaam', loc: 'Oegstgeest', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Speurtocht Staelduinse Bos', loc: 'Hoek van Holland', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'dagjeweg.nl — Den Haag', url: 'https://www.dagjeweg.nl/kalender/den-haag/28-december-2026' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/agenda/' },
    { label: 'dagjeweg.nl — Zuid-Holland kinderen kerstvakantie', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/kinderen/kerstvakantie/28-december-2026' },
  ],
};
