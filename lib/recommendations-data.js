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
  {
    title: 'Taiwanese lokale verkiezingen: oppositie KMT houdt Taipei, regerende DPP wint terrein',
    link: 'https://www.aljazeera.com/news/2026/11/28/taiwan-opposition-party-wins-re-election-in-taipei-mayoral-race',
    source: 'Al Jazeera',
    summary: 'Bij de lokale verkiezingen in Taiwan behield oppositiepartij KMT het burgemeesterschap van hoofdstad Taipei, maar de regerende, China-kritische DPP boekte onverwacht winst — onder meer in de stad Taichung — en haalde haar beste lokale resultaat in tien jaar. De uitslag, een vrijwel gelijke verdeling over de 22 steden en districten, geldt als een tegenvaller voor Peking, dat op groeiende steun voor hereniging had gehoopt. De stembusgang is ook een graadmeter, ruim een jaar voor de volgende presidentsverkiezing.',
    why: 'Taiwanese verkiezingen worden wereldwijd gelezen als signaal over de houding tegenover China — en Peking let scherp mee.',
    pubDate: '2026-11-28T12:00:00Z',
    added: '2026-11-30T15:13:00Z',
  },
  {
    title: 'Dronestormen boven Rusland en Oekraïne nemen toe terwijl vredesgesprekken slepen',
    link: 'https://kyivindependent.com/russia-claims-over-1-000-ukrainian-drones-downed-in-one-night-as-fires-rage-across-industrial-towns/',
    source: 'The Kyiv Independent',
    summary: 'Rusland zegt in één nacht ruim duizend Oekraïense drones te hebben neergehaald boven twintig regio\'s, waarbij branden uitbraken bij industriesteden. Oekraïne meldde kort daarvoor zijn eerste onderschepping van een straalaangedreven Russische drone met een laser. De escalatie in de lucht valt samen met door de VS bemiddelde gesprekken over een staakt-het-vuren, die tot nu toe geen doorbraak opleverden; beide partijen voeren de druk op het slagveld juist op nu de winter begint en Rusland de Oekraïense energievoorziening bestookt.',
    why: 'Terwijl diplomaten praten, wordt de dronewinter het nieuwe front — het slagveld bepaalt de onderhandelingspositie.',
    pubDate: '2026-11-29T12:00:00Z',
    added: '2026-11-30T15:13:00Z',
  },
  {
    title: 'Staten vechten plan van failliet Character.AI aan om privéchats van gebruikers te veilen',
    link: 'https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/',
    source: 'TechCrunch',
    summary: 'Een coalitie van 42 Amerikaanse procureurs-generaal verzet zich tegen het plan van chatbotbedrijf Character.AI om, als onderdeel van zijn faillissement, de chatgeschiedenis van ruim 21 miljoen gebruikers — onder wie zeker 2,1 miljoen minderjarigen — te veilen. De koper zou de data vrijwel ongelimiteerd kunnen gebruiken of doorverkopen. De veiling staat gepland voor 1 december; de staten noemen het in strijd met de privacywetgeving.',
    why: 'Mag je intieme AI-gesprekken als faillissementsboedel verkopen? Een testcase voor databescherming in het AI-tijdperk.',
    pubDate: '2026-11-25T12:00:00Z',
    added: '2026-11-30T05:13:00Z',
  },
];
