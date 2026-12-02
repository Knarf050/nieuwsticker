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
    title: 'VN-mensenrechtenkantoor: "gegronde redenen" dat Israël oorlogsmisdaden pleegde in Libanon',
    link: 'https://www.pbs.org/newshour/world/un-says-it-has-reasonable-grounds-to-believe-israel-committed-war-crimes-in-lebanon',
    source: 'PBS NewsHour',
    summary: 'Het mensenrechtenkantoor van de VN (OHCHR) concludeert in een nieuw rapport dat er "gegronde redenen" zijn om aan te nemen dat Israël oorlogsmisdaden heeft gepleegd in het conflict met Hezbollah in Libanon, en dat sommige daden mogelijk neerkomen op misdaden tegen de menselijkheid. Onderzoekers wijzen op dodelijke aanvallen op duidelijk herkenbare hulpverleners en ambulances en op "tactiek van de verschroeide aarde" in Zuid-Libanon. Het rapport beschrijft ook aanvallen van Hezbollah op burgers in Noord-Israël als oorlogsmisdaden. Israël noemt het rapport eenzijdig.',
    why: 'Een zwaarwegend VN-oordeel over de oorlog in Libanon — met scherpe verwijten aan beide kanten.',
    pubDate: '2026-12-01T12:00:00Z',
    added: '2026-12-02T05:13:00Z',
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
    title: 'Olietransport door Straat van Hormuz met 40 procent gedaald door Iraanse tankeraanvallen',
    link: 'https://www.aljazeera.com/news/2026/11/24/hormuz-oil-traffic-is-down-40-percent-are-irans-tanker-attacks-working',
    source: 'Al Jazeera',
    summary: 'Door de aanhoudende Iraanse aanvallen op olietankers is het scheepvaartverkeer door de Straat van Hormuz met zo\'n 40 procent teruggelopen — de route waarlangs ongeveer een vijfde van de wereldwijde olie wordt vervoerd. De VS handhaaft een blokkade van Iraanse havens en escorteert schepen door de zee-engte, terwijl Teheran dreigt een konvooi tankers te sturen om die blokkade te doorbreken. De inmiddels negen maanden durende oorlog tussen de VS en Iran stuwt de olieprijs op en houdt de regio in zijn greep.',
    why: 'De zenuw van de wereldolie ligt bij Hormuz — elke tankeraanval raakt de prijzen wereldwijd.',
    pubDate: '2026-11-24T12:00:00Z',
    added: '2026-12-01T05:13:00Z',
  },
  {
    title: 'Anthropic stelt training van volgend AI-model uit en pleit voor wetten om de AI-race te remmen',
    link: 'https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/',
    source: 'TechCrunch',
    summary: 'Anthropic stelt de pre-training van zijn volgende topmodel met minstens zes weken uit, tot januari, om eerst de beveiliging van de modelgewichten en de afstemming (alignment) op orde te krijgen. Het bedrijf benadrukt dat de stap preventief is, niet na een incident. In een uitgebreid essay bepleit topman Dario Amodei wetgeving die bedrijven verplicht de training of uitrol van modellen boven bepaalde capaciteitsdrempels te blokkeren zonder bijpassende veiligheidsmaatregelen; OpenAI-baas Sam Altman riep dezelfde dag op tot gedeelde veiligheidsnormen.',
    why: 'Een AI-koploper trapt zelf op de rem én vraagt de overheid om regels — een kantelpunt in het veiligheidsdebat.',
    pubDate: '2026-11-30T12:00:00Z',
    added: '2026-12-01T05:13:00Z',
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
