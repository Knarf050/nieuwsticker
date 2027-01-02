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
    title: 'Iran-oorlog laait op: doden bij VS-Israëlische aanvallen, Iran beschiet Israël en Golfstaten',
    link: 'https://www.aljazeera.com/features/2027/1/2/as-us-israel-resume-strikes-on-iran-what-happens-next',
    source: 'Al Jazeera',
    summary: 'Een dag na de hervatte Amerikaans-Israëlische aanvallen lopen de dodentallen in Iran volgens lokale media uiteen van ongeveer honderd (AP) tot meer dan 160 (CNN). Hoge functionarissen als Saeed Jalili en Ali Bagheri Kani zouden zijn gedood. Het lot van de hoogste leider Mojtaba Khamenei is omstreden: Israëlische media melden dat Israël inschat dat hij is omgekomen, terwijl de Iraanse minister van Buitenlandse Zaken tegen CNN zei dat hij leeft. Iran sloeg terug met tientallen raketten op Israël (zonder grote schade gemeld) en aanvallen op Golfstaten — Bahrein, Koeweit, Jordanië, Oman, Qatar en Saoedi-Arabië. Iran kampt met een vrijwel volledige internetblackout; Trump zegt dat de aanvallen doorgaan, Macron waarschuwt tegen verdere uitbreiding.',
    why: 'Het Midden-Oosten glijdt af naar een regionale oorlog — met het lot van de Iraanse leiding onzeker en zes Golfstaten erbij betrokken is het risico op een veel bredere brand acuut.',
    pubDate: '2027-01-02T14:00:00Z',
    added: '2027-01-02T15:13:00Z',
  },
  {
    title: 'Klein team zet met River-1-Base een open AI-model neer dat de grote labs uitdaagt',
    link: 'https://www.euronews.com/2027/01/01/four-people-60-days-could-this-new-ai-model-challenge-the-tech-giants',
    source: 'Euronews',
    summary: 'River AI heeft River-1-Base uitgebracht, een open-weight basismodel van 2,66 biljoen parameters (waarvan 52,8 miljard actief, met een contextvenster van 1 miljoen tokens). Volgens het bedrijf bouwde een team van slechts vier mensen het in ongeveer zestig dagen, getraind op 15,4 biljoen tokens met 2.304 Nvidia GB300-chips voor naar schatting zo\'n 7,5 miljoen dollar. River claimt in eigen benchmarks het veel grotere DeepSeek-V4-Pro-Base te verslaan. Het is een basismodel (nog niet afgestemd op chatten) en de cijfers zijn vooralsnog die van het bedrijf zelf; critici merken op dat "vier mensen" de forse inzet van 2.304 GPU\'s onderbelicht laat.',
    why: 'Een klein team dat met relatief weinig geld een frontier-model benadert — als de claims kloppen, zet dat de schaalvoordelen van de grote AI-labs onder druk.',
    pubDate: '2026-12-31T18:00:00Z',
    added: '2027-01-01T15:13:00Z',
  },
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
    title: 'S&P verlaagt kredietrating Nvidia na 118 miljard dollar aan AI-garantstellingen',
    link: 'https://fortune.com/2026/12/24/sp-downgrades-nvidia-credit-rating-118-billion-ai-guarantees',
    source: 'Fortune',
    summary: 'Kredietbeoordelaar S&P heeft de langetermijnrating van Nvidia één stap verlaagd naar AA-, met een negatief vooruitzicht. Aanleiding is dat Nvidia zich volgens eigen jaarstukken garant heeft gesteld voor maximaal 118 miljard dollar aan verplichtingen van andere bedrijven in de AI-sector; de grootste garantie (tot 105 miljard) dekt een datacenter in Ohio met OpenAI als huurder. Nvidia heeft op die garanties nog niets hoeven betalen, maar S&P waarschuwt dat de omvang ervan het financiële risico vergroot nu de financiering van de AI-bouwgolf steeds meer in kringetjes rondgaat.',
    why: 'Een zeldzame barst in het AI-succesverhaal: het waardevolste techbedrijf wordt nu financieel kwetsbaarder geacht door het web van garanties dat de AI-expansie overeind houdt.',
    pubDate: '2026-12-24T12:00:00Z',
    added: '2026-12-25T15:13:00Z',
  },
];
