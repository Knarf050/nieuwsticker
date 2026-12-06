/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zondag 6 december 2026',
  updatedAt: '06-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'hele dag', title: 'Sinterklaasspeurtocht met Parkjacht — zoek de 8 vermiste Pieten', loc: 'Haags park', tag: 'Familie', highlight: true },
        { time: '12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'doorlopend', title: 'We Stick Together — met tijdelijke Kids Club', loc: 'TENT', tag: 'Familie', highlight: true },
        { time: 'laatste dag', title: 'Pietenspeurtocht (3-7 jaar)', loc: 'Stadsparken', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Royal Delft Experience — productieproces Delfts blauw', loc: 'Delft', tag: 'Familie', highlight: true },
        { time: '10:30–16:30', title: 'Kinderdijk — molens (t/m 31 dec)', loc: 'Kinderdijk', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'kidsproof.nl — Den Haag sinterklaas', url: 'https://www.kidsproof.nl/denhaag/uitjes/sinterklaas/' },
    { label: 'oazis.app — We Stick Together Rotterdam', url: 'https://oazis.app/en/event/we-stick-together-rotterdam-2026-12-06' },
    { label: 'anwb.nl — dagje uit Zuid-Holland', url: 'https://www.anwb.nl/eropuit/dagje-uit/nederland/zuid-holland' },
  ],
};
