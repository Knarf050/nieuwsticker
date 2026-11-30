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
  {
    title: 'Chipsancties tegen China bijten: Nvidia-verkopers zoeken nieuwe kopers, Chinese labs wijken uit',
    link: 'https://www.cnbc.com/2026/11/25/nvidia-china-ai-chip-remote-access.html',
    source: 'CNBC',
    summary: 'Sinds de VS medio november de export en verhuur van geavanceerde AI-chips richting China verder aan banden legde, is er een ongewoon grote hoeveelheid Nvidia-chips op de tweedehandsmarkt verschenen en zoeken verkopers nieuwe afnemers. Chinese AI-labs zoals Moonshot proberen via datacenters in Europa en Zuidoost-Azië alsnog aan rekenkracht te komen. Analisten verwachten vooral vertraging en hogere kosten, geen einde aan de Chinese AI-opmars.',
    why: 'De tech-koude-oorlog verschuift van wetten naar de praktijk — en bepaalt wie straks de krachtigste AI traint.',
    pubDate: '2026-11-25T12:00:00Z',
    added: '2026-11-27T05:13:00Z',
  },
  {
    title: 'Xi zet anticorruptiecampagne door: Shanghai-partijchef Chen Jining onder onderzoek',
    link: 'https://www.cnn.com/2026/11/24/china/china-chen-jining-investigated-purge-intl-hnk',
    source: 'CNN',
    summary: 'De Chinese tuchtwaakhond heeft de partijchef van Shanghai, Politburo-lid Chen Jining, onder onderzoek geplaatst wegens "ernstige schendingen van discipline en wet" — de gebruikelijke formulering voor corruptie. Chen (62) is het vierde Politburo-lid dat sinds het partijcongres van 2022 valt in de aanhoudende campagne van president Xi. Op de eerste handelsdag na het nieuws zakte de Shanghai-index 2 procent en halfgeleideraandelen bijna 8 procent.',
    why: 'Xi ruimt opnieuw een topfiguur op — een blik op de machtsstrijd binnen de Chinese top.',
    pubDate: '2026-11-24T12:00:00Z',
    added: '2026-11-28T05:13:00Z',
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
    title: 'Oekraïne wijst Amerikaans "land voor vrede"-voorstel af; strijd om de Donbas blijft het breekpunt',
    link: 'https://www.aljazeera.com/news/2026/11/27/ukraine-rejects-unfavourable-compromises-as-it-frees-more-territory',
    source: 'Al Jazeera',
    summary: 'Amerikaanse onderhandelaars legden Kyiv twee voorstellen voor waarbij Oekraïne de zwaar verdedigde "vestinggordel" in Donetsk zou opgeven in ruil voor onder meer NAVO-lidmaatschap. President Zelensky wijst zo\'n gedwongen terugtrekking af en zegt geen akkoord te accepteren dat "Oekraïne laat betalen voor de oorlog", al is hij bereid tot een staakt-het-vuren langs de huidige frontlijn. Op het slagveld claimt Kyiv juist terreinwinst en zware Russische verliezen.',
    why: 'Grondgebied en veiligheidsgaranties blijven de harde knoop — en Kyiv weigert zich te laten dwingen.',
    pubDate: '2026-11-27T12:00:00Z',
    added: '2026-11-29T05:13:00Z',
  },
];
