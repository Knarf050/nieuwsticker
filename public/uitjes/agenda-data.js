/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Zondag 29 november 2026',
  updatedAt: '29-11-2026, 07:12',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: 'laatste dag', title: 'Smaak van de Winter — Italiaanse markt', loc: 'Grote Kerk', tag: 'Markt', highlight: true },
        { time: '16:00', title: 'Percossa — "Bommetje!"', loc: 'Koninklijke Schouwburg', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: 'vandaag', title: 'De Mega Sint Show 2026', loc: 'Rotterdam', tag: 'Familie', highlight: true },
        { time: '15:30', title: 'Jong Metropole & Jeangu Macrooy', loc: 'LantarenVenster', tag: 'Muziek' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'met Sinterklaasbrunch', title: 'De Stad van Sint — Pietendiploma en pepernoten', loc: 'Museumpark Archeon, Alphen aan den Rijn', tag: 'Familie', highlight: true },
        { time: 'doorlopend', title: 'Museum Prinsenhof — verhaal van Willem van Oranje', loc: 'Delft', tag: 'Expositie' },
      ],
    },
  ],
  sources: [
    { label: 'grote-kerk.nl — agenda', url: 'https://www.grote-kerk.nl/bezoek/evenementenagenda' },
    { label: 'uitrotterdam.com — dit weekend', url: 'https://uitrotterdam.com/dit-weekend-in-rotterdam/' },
    { label: 'archeon.nl — De Stad van Sint', url: 'https://www.archeon.nl/en/events/the-city-of-sint.html' },
  ],
};
