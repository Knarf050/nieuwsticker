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
    title: 'Tweede feestdagenbestand Oekraïne-Rusland ingegaan na gevangenenruil en dodelijke aanvallen',
    link: 'https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/',
    source: 'CBS News',
    summary: 'Een tweede staakt-het-vuren van 48 uur (rond Nieuwjaar) is woensdagavond ingegaan en loopt tot vrijdagavond, aldus het Russische ministerie van Defensie. Het volgt op een door de VS bemiddelde gevangenenruil (honderden aan beide kanten), maar ook op een nacht van dodelijke Russische aanvallen: volgens Zelensky vuurde Rusland er vooraf meer dan 50 raketten en zo\'n 350 drones af op de Oekraïense infrastructuur. Directe schendingen zijn niet gemeld. Een duurzaam akkoord ontbreekt nog; Trump zegt Poetin te hebben gesproken en "een sterk gevoel" te hebben dat die de oorlog wil beëindigen.',
    why: 'Na het mislukte kerstbestand nu een tweede feestdagenpauze — maar het dodelijke salvo vlak ervoor laat zien hoe ver echte vrede nog weg is.',
    pubDate: '2026-12-31T06:00:00Z',
    added: '2026-12-31T05:13:00Z',
  },
  {
    title: 'Hackers stelen broncode van twee Gemini-AI-modellen bij inbraak bij Google',
    link: 'https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html',
    source: 'CNBC',
    summary: 'Google maakte op 29 december bekend dat een aanvaller code heeft gestolen van twee Gemini-modellen — Gemini 4 Hydrogen en Gemini 4 Carbon — bij een inbraak op 24 en 25 december in een losstaande cloud-testomgeving, via een lek rond de inloggegevens van een medewerker. Volgens Google is de toegang geblokkeerd en zijn er geen aanwijzingen voor manipulatie van de modellen, betrokkenheid van een insider of toegang tot klant-, gebruikers- of trainingsdata, noch tot de nog niet uitgebrachte modellen. Het bedrijf zegt niet precies wat er is buitgemaakt of wie erachter zit en werkt samen met justitie. Het aandeel Alphabet zakte licht.',
    why: 'Een zeldzame diefstal van de modelcode van een AI-topspeler — het verhoogt de inzet rond de vraag hoe goed de grootste AI-bedrijven hun kroonjuwelen kunnen beschermen.',
    pubDate: '2026-12-29T18:00:00Z',
    added: '2026-12-30T05:13:00Z',
  },
  {
    title: 'Cuba verbreekt de banden met de VS na aanval; spoedzitting VN-Veiligheidsraad',
    link: 'https://www.cbc.ca/news/world/livestory/trump-speaks-us-precision-strike-on-cuba-9.7475609',
    source: 'CBC',
    summary: 'Na de Amerikaanse aanval op Havana heeft Cuba de diplomatieke betrekkingen met de VS verbroken en een termijn gesteld voor het vertrek van Amerikaans diplomatiek personeel; ook schort het de terugname van Cubaanse migranten op. Havana ontkent een bedreiging te vormen of offensieve wapens te bezitten — Trump koppelde het doelwit aan de productie van aanvalsdrones. De VN-Veiligheidsraad kwam in spoedzitting bijeen, op verzoek van Cuba en later ook China en Rusland; VN-chef Guterres veroordeelde de aanval en bondgenoten riepen op tot de-escalatie. Trump waarschuwde "we zijn nog niet klaar" en dreigt met een zwaardere aanval bij vergelding; Democraten in het Congres willen een resolutie om militaire actie tegen Cuba te beperken.',
    why: 'Een aanval is uitgegroeid tot een volledige diplomatieke breuk en een VN-crisis — de scherpste confrontatie tussen de VS en Cuba in decennia.',
    pubDate: '2026-12-29T06:00:00Z',
    added: '2026-12-29T05:13:00Z',
  },
  {
    title: 'Amerikaanse zeeblokkade legt Iraanse olie-export vrijwel stil',
    link: 'https://www.aljazeera.com/news/2026/12/25/how-is-iran-exporting-oil-despite-the-us-naval-blockade',
    source: 'Al Jazeera',
    summary: 'Volgens marktdata (Kpler, IMF) die Al Jazeera aanhaalt heeft de Amerikaanse zeeblokkade de Iraanse olie-export over zee teruggebracht van zo\'n 1,8 miljoen vaten per dag vóór de oorlog naar vrijwel nul in december; het Amerikaanse Centcom zegt dat het Iran meer dan 35 miljard dollar aan inkomsten heeft gekost. Er glippen nog kleine ladingen door en Teheran zoekt sluiproutes — bijvoorbeeld mengen met Iraakse olie en omlabelen — terwijl de waarnemend olieminister de Amerikaanse claims afdoet. Analisten denken dat Iran de blokkade niet met militaire middelen alleen kan breken. De druk valt samen met stroomuitval en gastekorten in het land.',
    why: 'Niet de raketten maar de economische wurggreep kan het beslissende front van de Iran-oorlog worden: een olie-export van bijna nul snijdt de inkomsten van het regime af.',
    pubDate: '2026-12-25T12:00:00Z',
    added: '2026-12-28T05:13:00Z',
  },
  {
    title: 'S&P verlaagt kredietrating Nvidia na 118 miljard dollar aan AI-garantstellingen',
    link: 'https://fortune.com/2026/12/24/sp-downgrades-nvidia-credit-rating-118-billion-ai-guarantees',
    source: 'Fortune',
    summary: 'Kredietbeoordelaar S&P heeft de langetermijnrating van Nvidia één stap verlaagd naar AA-, met een negatief vooruitzicht. Aanleiding is dat Nvidia zich volgens eigen jaarstukken garant heeft gesteld voor maximaal 118 miljard dollar aan verplichtingen van andere bedrijven in de AI-sector; de grootste garantie (tot 105 miljard) dekt een datacenter in Ohio met OpenAI als huurder. Nvidia heeft op die garanties nog niets hoeven betalen, maar S&P waarschuwt dat de omvang ervan het financiële risico vergroot nu de financiering van de AI-bouwgolf steeds meer in kringetjes rondgaat.',
    why: 'Een zeldzame barst in het AI-succesverhaal: het waardevolste techbedrijf wordt nu financieel kwetsbaarder geacht door het web van garanties dat de AI-expansie overeind houdt.',
    pubDate: '2026-12-24T12:00:00Z',
    added: '2026-12-25T15:13:00Z',
  },
  {
    title: 'Chinese Moonshot brengt AI-model uit dat op eigen Chinese chips draait',
    link: 'https://www.euronews.com/2026/12/22/chinas-moonshot-unveils-ai-model-built-for-homegrown-chips',
    source: 'Euronews',
    summary: 'Het Chinese AI-bedrijf Moonshot heeft Kimi K3.2 Flash uitgebracht, een licht model dat mikt op snelheid en lage kosten en dat volgens het bedrijf kan draaien op Chinese chips — waaronder Huawei\'s Ascend 950DT en Alibaba\'s Zhenwu M890. De lancering valt samen met de nieuwe Amerikaanse exportwetten die de uitvoer van geavanceerde AI-chips naar China verder aan banden leggen. Peking dreigt met "resolute maatregelen" als die wet kracht krijgt en zet vol in op eigen chips om minder afhankelijk te zijn van Nvidia.',
    why: 'Precies nu Washington de chipkraan dichtdraait, laat China zien dat zijn AI-modellen steeds minder afhankelijk zijn van Amerikaanse hardware.',
    pubDate: '2026-12-22T12:00:00Z',
    added: '2026-12-22T15:13:00Z',
  },
];
