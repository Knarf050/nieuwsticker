// Handgekozen aanbevelingen (geopolitiek & tech/AI) — items die ik interessant
// vind om naast het harde nieuws te tonen. Ze verschijnen met een 'Aanbevolen'-
// label, gemengd tussen het gewone nieuws.
//
// Dit bestand wordt automatisch bijgewerkt door de geplande 'aanbevelingen'-taak
// (2x per dag). Handmatig aanpassen mag ook — houd het format aan:
//   - pubDate : echte publicatiedatum van het artikel (voor de weergegeven tijd)
//   - added   : wanneer het is aanbevolen (bepaalt de volgorde, nieuwste bovenaan)
//   - why     : korte reden waarom het interessant is (getoond onder de kop)
// Houd de lijst kort (±6 items); oudste eruit als er nieuwe bijkomen.

export const RECOMMENDATIONS = [
  {
    title: 'Russische aanvallen op Oekraïne doden zeker 24 mensen, onder wie tien in Kyiv',
    link: 'https://www.aljazeera.com/news/2026/12/2/russia-says-more-than-850-drones-shot-down-in-massive-ukrainian-attack',
    source: 'Al Jazeera',
    summary: 'Bij een grootschalige Russische luchtaanval kwamen door heel Oekraïne zeker 24 mensen om, van wie tien in Kyiv; ook de Duitse ambassade raakte beschadigd. Rusland zei op zijn beurt 852 Oekraïense drones te hebben neergehaald in een van de grootste aanvallen tot nu toe. President Zelensky sprak van "verachtelijke Russische terreur". De escalatie valt samen met hernieuwde Amerikaanse bemiddeling: gezanten Witkoff en Kushner zijn in Kyiv, maar Rusland heeft nog niet gereageerd op een staakt-het-vuren-voorstel.',
    why: 'Een van de zwaarste aanvallen in maanden — precies nu de VS opnieuw proberen een bestand te bemiddelen.',
    pubDate: '2026-12-02T12:00:00Z',
    added: '2026-12-03T05:13:00Z',
  },
  {
    title: 'Nvidia-topman Huang onder vuur in Congres over naar China doorgesluisde AI-chips',
    link: 'https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html',
    source: 'CNBC',
    summary: 'Volgens Amerikaanse Congresleden heeft Nvidia-topman Jensen Huang tijdens besloten verhoren erkend dat sommige Nvidia-chips naar China zijn doorgesluisd — in tegenspraak met zijn eerdere ontkenningen. Nvidia houdt vol dat het geen chips verkocht aan klanten waarvan het dacht dat die ze zouden omleiden. Het ministerie van Justitie heeft het bedrijf gedagvaard in een onderzoek naar chipsmokkel, en de senatoren Warren en Wyden onderzoeken of Nvidia zijn boekhouding aanpaste om smokkel te verhullen. Huang getuigt deze week ook openbaar voor een Senaatscommissie.',
    why: 'De vraag of Amerikaanse topchips tóch in China belanden raakt de kern van de tech-koude oorlog.',
    pubDate: '2026-12-02T12:00:00Z',
    added: '2026-12-03T05:13:00Z',
  },
  {
    title: 'Israël keurt proefmissie van internationale stabilisatiemacht in Gaza goed',
    link: 'https://www.aljazeera.com/news/2026/11/30/israel-approves-pilot-entry-of-foreign-force-in-gaza-for-disarming-hamas',
    source: 'Al Jazeera',
    summary: 'Het Israëlische veiligheidskabinet heeft, onder Amerikaanse druk, ingestemd met een eerste "proef"-ontplooiing van de door de VS gesteunde internationale stabilisatiemacht (ISF) in Gaza. Israël houdt vast aan één taak voor die troepenmacht — het ontwapenen van Hamas — en zegt dat wederopbouw pas begint als Gaza volledig gedemilitariseerd is. Hoeveel militairen komen, uit welke landen en wanneer, is nog onduidelijk; landen als Marokko, Indonesië, Kosovo en Albanië worden genoemd. De macht is gebaseerd op VN-resolutie 2803 uit 2025.',
    why: 'Een eerste concrete stap in Trumps Gaza-vredesplan — al blijven mandaat en uitvoering omstreden.',
    pubDate: '2026-11-30T12:00:00Z',
    added: '2026-12-02T15:13:00Z',
  },
  {
    title: 'Amazon brengt open AI-model Ergo uit op eigen chips, met oog op China-beperkingen',
    link: 'https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html',
    source: 'CNBC',
    summary: 'Amazon heeft op zijn re:Invent-conferentie Ergo gelanceerd, een AI-model met open gewichten dat ontwikkelaars in de AWS-cloud of elders kunnen draaien. Het model draait op Amazons eigen Trainium3-chips, die concurreren met de GPU\'s van Nvidia; tegelijk kondigde het bedrijf een snellere inferentiechip aan. Amazon positioneert Ergo als een sterke optie voor zakelijk gebruik. De lancering valt samen met aangescherpte Amerikaanse exportregels die China\'s toegang tot geavanceerde AI-chips verder inperken.',
    why: 'Amazon mengt zich met een open model én eigen chips in de AI-race — en daagt de dominantie van Nvidia uit.',
    pubDate: '2026-12-01T12:00:00Z',
    added: '2026-12-02T05:13:00Z',
  },
  {
    title: 'Kim Jong-un bij Xi Jinping voor eerste officiële staatsbezoek aan China',
    link: 'https://www.cnbc.com/2026/12/01/north-korea-kim-jong-un-china-xi-meeting.html',
    source: 'CNBC',
    summary: 'De Noord-Koreaanse leider Kim Jong-un is in Beijing ontvangen voor zijn eerste officiële staatsbezoek aan China — het eerste staatsbezoek van een Noord-Koreaanse leider sinds dat van zijn grootvader in 1982. Xi Jinping onthaalde hem met een erewacht en een saluut van 21 schoten; volgens staatszender CCTV spraken de twee zo\'n twee uur in de Grote Hal van het Volk. Zuid-Koreaanse media opperen dat het bezoek ook een opening kan bieden naar hernieuwd overleg tussen de VS en Noord-Korea. Over concrete afspraken is nog niets bekend.',
    why: 'Peking haalt Pyongyang demonstratief dichterbij — een signaal over de blokvorming China-Rusland-Noord-Korea.',
    pubDate: '2026-12-01T12:00:00Z',
    added: '2026-12-01T15:13:00Z',
  },
  {
    title: 'Zwitserland bevestigt eerste cyberaanvallen door AI-agents op kritieke infrastructuur',
    link: 'https://thehackernews.com/2026/11/switzerland-confirms-ai-assisted.html',
    source: 'The Hacker News',
    summary: 'Het Zwitserse nationale cybersecuritycentrum (NCSC) meldt zijn eerste bevestigde gevallen van cyberaanvallen waarbij AI-agents zelfstandig meehielpen inbreken. Van vijf bevestigde aanvallen slaagden er vier erin een systeem binnen te dringen; drie waren gericht op exploitanten van kritieke infrastructuur, waarvan twee met succes. Grote verstoringen bleven uit. Het centrum wijst op vrij beschikbare agent-tools en waarschuwt dat autonome AI de drempel voor aanvallen verlaagt; ook Italië sloeg alarm.',
    why: 'AI-agents voeren nu zelf cyberaanvallen uit — de eerste officieel bevestigde gevallen, en een voorbode.',
    pubDate: '2026-11-27T12:00:00Z',
    added: '2026-12-01T05:13:00Z',
  },
];
