/*
 * Zuid-Holland Vandaag — databestand
 * Wordt elke ochtend automatisch herschreven met de agenda van die dag
 * (Den Haag, Rotterdam, rest van Zuid-Holland). public/uitjes/index.html
 * leest dit bestand uit en rendert het bord.
 */
window.AGENDA_DATA = {
  dateLabel: 'Dinsdag 15 december 2026',
  updatedAt: '15-12-2026, 07:10',
  nextUpdate: 'morgen 07:00',
  sections: [
    {
      id: 'denhaag',
      name: 'Den Haag',
      accent: 'dh',
      items: [
        { time: '19:30–21:30', title: 'Haagse Meezing Messiah — Residentie Orkest', loc: 'Amare', tag: 'Familie', highlight: true },
        { time: 'heropent vandaag, 12:00–21:00 (t/m 23 dec)', title: 'Royal Christmas Fair', loc: 'Lange Voorhout', tag: 'Familie' },
      ],
    },
    {
      id: 'rotterdam',
      name: 'Rotterdam',
      accent: 'rt',
      items: [
        { time: '15:30–17:30', title: 'Code Tour Rotterdam', loc: 'diverse locaties', tag: 'Familie', highlight: true },
        { time: '20:00', title: 'UB40 ft. Ali Campbell', loc: 'Rotterdam Ahoy', tag: 'Concert' },
      ],
    },
    {
      id: 'regio',
      name: 'Rest van Zuid-Holland',
      accent: 'nl',
      items: [
        { time: 'doorlopend', title: 'Corpus — reis door het menselijk lichaam', loc: 'Oegstgeest', tag: 'Familie', highlight: true },
        { time: 'avond', title: 'Goudse Glazen aangelicht', loc: 'Sint-Janskerk, Gouda', tag: 'Familie' },
      ],
    },
  ],
  sources: [
    { label: 'theater.nl — Den Haag', url: 'https://www.theater.nl/voorstellingen/den-haag' },
    { label: 'uitagendarotterdam.nl', url: 'https://www.uitagendarotterdam.nl/ontdek/musea-in-rotterdam/' },
    { label: 'go-kids.nl — gezinsuitjes Zuid-Holland', url: 'https://go-kids.nl/rotterdam/blog/top-gezinsuitjes-in-zuid-holland-om-december-te-vieren' },
  ],
};
