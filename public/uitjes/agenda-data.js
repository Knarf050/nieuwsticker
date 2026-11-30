/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Maandag 30 november 2026',
  updatedAt: '30-11-2026, 07:12',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'vandaag', title: 'DakhaBrakha', loc: 'PAARD', tag: 'Muziek', highlight: true },
        { time: 'opent vandaag (t/m 18 dec)', title: 'Maquette "Stad van de Toekomst"', loc: 'Atrium City Hall', tag: 'Expositie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vandaag', title: 'Harry Femer', loc: 'BIRD', tag: 'Muziek', highlight: true },
        { time: 'doorlopend (t/m 29 mrt 2027)', title: 'Marisol — overzichtstentoonstelling', loc: 'Depot Boijmans Van Beuningen', tag: 'Expositie' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend (t/m 31 dec)', title: '"Dutch Classics" — expositie', loc: 'Oude Kerk, Delft', tag: 'Expositie', highlight: true },
        { time: 'doorlopend', title: 'TU Delft Science Centre', loc: 'Delft — techniekstudio\'s voor kinderen', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'uitdenhaag.net — agenda', url: 'https://uitdenhaag.net/' },
    { label: 'songkick.com — Rotterdam', url: 'https://www.songkick.com/metro-areas/31405-netherlands-rotterdam' },
    { label: 'dagjeweg.nl — Zuid-Holland', url: 'https://www.dagjeweg.nl/kalender/zuid-holland/uitgaan' },
  ],
};
