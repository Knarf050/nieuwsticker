/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Dinsdag 1 december 2026',
  updatedAt: '01-12-2026, 07:12',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '20:00', title: 'De 4 Jaargetijden — ballet', loc: 'AFAS Circustheater', tag: 'Theater', highlight: true },
        { time: 'doorlopend', title: 'Raquel Maulwurf & Mesdag — expositie', loc: 'Museum Panorama Mesdag', tag: 'Expositie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'opent vandaag (t/m 28 feb)', title: 'Winterwijck — schaatsen en winterspelen', loc: 'Plaswijckpark', tag: 'Familie', highlight: true },
        { time: 'vandaag', title: 'Pietenspeurtocht', loc: 'Stadsparken en -bossen', tag: 'Familie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'TU Delft Science Centre', loc: 'Delft — techniekstudio\'s voor kinderen', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Museum Prinsenhof — verhaal van Willem van Oranje', loc: 'Delft', tag: 'Expositie' },
      ],
    },
  ],
  sources: [
    { label: 'podiuminfo.nl — Den Haag', url: 'https://www.podiuminfo.nl/concertagenda/zuid-holland/den-haag/' },
    { label: 'winterwonderlandrotterdam.nl', url: 'https://www.winterwonderlandrotterdam.nl/' },
    { label: 'dagjeweg.nl — Zuid-Holland kerstmarkten', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/kerstmarkten' },
  ],
};
