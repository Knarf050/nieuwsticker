/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Donderdag 24 december 2026 — Kerstavond',
  updatedAt: '24-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '19:00', title: 'KinderKerstmusical', loc: 'Doopsgezinde Kerk', tag: 'Familie', highlight: true },
        { time: 'avond, gratis', title: 'Kerstnachtdienst', loc: 'Grote Kerk', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '10:00–17:00', title: 'Kunsthal Rotterdam — kerstavond geopend', loc: 'Rotterdam', tag: 'Familie', highlight: true },
        { time: 'met Jonna Fraser', title: 'Winter Wonderland — I Love Urban Xmas Special', loc: 'Rotterdam Ahoy', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'vanavond', title: 'Kerstwandeling', loc: 'Stellendam', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Archeon — Vier de winter, met haardvuren', loc: 'Alphen aan den Rijn', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'stappenindenhaag.nl — kerstavond', url: 'https://stappenindenhaag.nl/agenda-evenement/kerstavond/' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/agenda/' },
    { label: 'dagjeweg.nl — kerst Zuid-Holland', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/kerst' },
  ],
};
