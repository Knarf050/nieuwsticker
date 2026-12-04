/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Vrijdag 4 december 2026',
  updatedAt: '04-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '20:15', title: 'Berlioz — Symphonie fantastique', loc: 'Amare, Concertzaal', tag: 'Concert', highlight: true },
        { time: '12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vanavond', title: 'Jandino — jubileumshow bij WielerZesdaagse', loc: 'Ahoy', tag: 'Show', highlight: true },
        { time: '20:00–22:00', title: 'Evita', loc: 'Nieuwe Luxor', tag: 'Theater' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Koninklijke Porceleyne Fles — rondleiding aardewerkfabriek', loc: 'Delft', tag: 'Familie', highlight: true },
        { time: '10:30–16:30', title: 'Kinderdijk — molens (t/m 31 dec)', loc: 'Kinderdijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'thehagueonline.com — 2026 Calendar', url: 'https://thehagueonline.com/2026-calendar/' },
    { label: 'uitagendarotterdam.nl — theateragenda', url: 'https://www.uitagendarotterdam.nl/ontdek/theater-in-rotterdam/de-theater-agenda-van-rotterdam/' },
    { label: 'ahoyexclusive.nl — agenda', url: 'https://www.ahoyexclusive.nl/agenda' },
  ],
};
