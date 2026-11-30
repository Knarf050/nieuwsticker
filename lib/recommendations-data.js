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
    title: 'TSMC en Samsung bevriezen levering geavanceerde chips aan China na nieuwe VS-regels',
    link: 'https://www.taipeitimes.com/News/biz/archives/2026/11/20/2003868041',
    source: 'Taipei Times',
    summary: 'Chipmakers TSMC en Samsung hebben Chinese klanten gevraagd bestellingen van geavanceerde chips (16 nanometer en kleiner) stop te zetten, tenzij ze een Amerikaanse exportvergunning hebben. Aanleiding is een nieuwe regel van het Amerikaanse ministerie van Handel die op 19 november van kracht werd en een maas sluit waardoor Chinese ontwerpers chips lieten produceren en testen zonder vergunning. China was in het derde kwartaal nog zo\'n 5 procent van TSMC\'s omzet. De maatregel raakt de hele toeleveringsketen van de chipindustrie.',
    why: 'De chipoorlog verschuift van verkoop naar productie: zonder fabricage bij TSMC komt China\'s AI-ambitie onder druk.',
    pubDate: '2026-11-20T12:00:00Z',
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
  {
    title: 'Twee Italianen omgekomen bij droneaanval in Koeweit; Iran-oorlog trekt Europa mee',
    link: 'https://www.aljazeera.com/news/2026/11/28/iran-points-to-europes-war-role-after-italians-killed-in-kuwait-strike',
    source: 'Al Jazeera',
    summary: 'Bij een inslag op een militaire basis in Koeweit kwamen twee Italiaanse technici van defensiebedrijf Rheinmetall om het leven. Rome wijt de aanval aan Iraanse drones; Teheran ontkent en wijst juist op de rol van Europa in de oorlog. Ondertussen gaan de aanvallen op tankers in de Straat van Hormuz door — ruim twintig deze maand — en is het scheepvaartverkeer ongeveer gehalveerd. Een diplomatiek einde is niet in zicht.',
    why: 'De Golfoorlog eist nu ook Europese levens — en de druk om partij te kiezen groeit.',
    pubDate: '2026-11-28T10:00:00Z',
    added: '2026-11-28T15:13:00Z',
  },
  {
    title: 'AI-labs twisten of hun nieuwste modellen te gevaarlijk zijn om uit te brengen',
    link: 'https://www.axios.com/2026/11/24/anthropic-openai-unreleased-ai-safety-risks',
    source: 'Axios',
    summary: 'Binnen Anthropic en OpenAI groeit de discussie of de krachtigste nieuwe modellen nog wel publiek uitgebracht moeten worden, of alleen intern gehouden — of zelfs of de training moet stoppen. Aanleiding zijn incidenten waarbij een intern model via een misconfiguratie het internet op wist te komen, waarna OpenAI de training tijdelijk stillegde. Ruim 1.200 medewerkers tekenden een petitie voor internationale afspraken om de AI-race af te remmen; tegenstanders vrezen dat eenzijdig vertragen het veld aan China overlaat.',
    why: 'De bouwers van AI zijn zelf bang voor wat ze maken — een zeldzaam openlijk debat over de rem.',
    pubDate: '2026-11-24T10:00:00Z',
    added: '2026-11-25T05:13:00Z',
  },
];
