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
    title: 'Microsoft-president: AI "ontglipt onze controle", roept Congres op tot veiligheidswet',
    link: 'https://www.cnbc.com/2026/12/08/microsoft-president-asks-congress-to-pass-ai-safety-regulation-in-2027.html',
    source: 'CNBC',
    summary: 'Microsoft-president Brad Smith waarschuwt dat kunstmatige intelligentie "aan onze controle begint te ontsnappen" en roept het Amerikaanse Congres op in de eerste helft van 2027 een AI-veiligheidswet aan te nemen. Hij wil dat de overheid geavanceerde modellen vóór publieke uitrol kan beoordelen en de gevaarlijkste capaciteiten wettelijk kan begrenzen — desnoods een uitrol tegenhouden. De regering-Trump en techleiders als Nvidia-topman Jensen Huang verzetten zich juist tegen strengere regels, met het argument dat afremmen vooral China helpt.',
    why: 'Nu ook Microsoft om overheidsgrenzen vraagt, verschuift het AI-veiligheidsdebat van de labs naar Washington.',
    pubDate: '2026-12-08T12:00:00Z',
    added: '2026-12-08T15:13:00Z',
  },
  {
    title: 'CIA-directeur: Rusland beëindigt oorlog deze winter niet; patstelling houdt aan',
    link: 'https://www.taipeitimes.com/News/front/archives/2026/12/07/2003869010',
    source: 'Taipei Times',
    summary: 'CIA-directeur John Ratcliffe zegt dat Rusland de oorlog in Oekraïne deze winter waarschijnlijk niet beëindigt: Poetin wacht af of Oekraïne opnieuw een winter doorkomt en of het tij in zijn voordeel keert, en overweegt pas op zijn vroegst in het voorjaar diplomatie. Ratcliffe noemt het front een patstelling en schat de Russische verliezen op zo\'n 700.000 doden en 1,5 miljoen gewonden. Over Iran sprak hij van "strategisch geduld": Washington zet vooral in op economische druk in plaats van nieuwe aanvallen.',
    why: 'Een zeldzaam openlijk strategisch oordeel uit Washington: geen snel einde aan de oorlog, en de winter wordt beslissend.',
    pubDate: '2026-12-07T12:00:00Z',
    added: '2026-12-08T05:13:00Z',
  },
  {
    title: 'Westerse bondgenoten scherpen aanpak van Russische "schaduwvloot" aan',
    link: 'https://www.aljazeera.com/news/2026/12/4/ukraines-western-allies-vow-tougher-clampdown-on-russias-shadow-fleet',
    source: 'Al Jazeera',
    summary: 'Op een door Frankrijk en het VK geleide bijeenkomst in Parijs spraken zo\'n veertig landen af harder op te treden tegen Ruslands "schaduwvloot": verouderde tankers waarmee Moskou westerse oliesancties ontwijkt. Ze willen vaker schepen inspecteren en aan boord gaan, kapiteins en maritieme dienstverleners op sanctielijsten zetten en de brandstoflevering aan Rusland beperken. Volgens de Franse defensieminister verscheept Rusland inmiddels zo\'n 80 procent van zijn olie via die vloot. Een bijbehorend EU-sanctiepakket stuit nog op verzet van enkele lidstaten.',
    why: 'De olie-inkomsten financieren Ruslands oorlog — de schaduwvloot droogleggen is het nieuwe economische front.',
    pubDate: '2026-12-04T12:00:00Z',
    added: '2026-12-07T05:13:00Z',
  },
  {
    title: 'OpenAI blijft achter op omzetdoel; AI-aandelen wereldwijd onderuit',
    link: 'https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html',
    source: 'CNBC',
    summary: 'Volgens The Wall Street Journal bleef de omzet van OpenAI op jaarbasis steken rond de 50 miljard dollar — zo\'n 20 procent onder het interne doel voor het vierde kwartaal, deels door een trage lancering van GPT-6.2. Het bericht joeg beleggers schrik aan: chip- en "neocloud"-aandelen kelderden en de Nasdaq verloor ruim 2 procent. De tegenvaller voedt twijfels over de houdbaarheid van de enorme AI-investeringen en kan de geplande beursgang van OpenAI in 2027 raken. Het kwartaal loopt nog tot eind december, dus de cijfers kunnen nog veranderen.',
    why: 'Eerste echte barst in het AI-optimisme: als zelfs OpenAI tegenvalt, wankelt de hele AI-beurshausse.',
    pubDate: '2026-12-04T12:00:00Z',
    added: '2026-12-06T05:13:00Z',
  },
  {
    title: 'Iraanse economie in vrije val: rial op recordlaagte, inflatie boven 90 procent',
    link: 'https://www.thenationalnews.com/news/us/2026/12/02/iran-economy-war/',
    source: 'The National',
    summary: 'De Iraanse economie kraakt onder de oorlog met de VS en hernieuwde sancties. De rial zakte naar een recordlaagte van rond de 3 miljoen per dollar — ruim 60 procent minder in een jaar — nadat Washington nieuwe sancties tegen Iraanse wisselkantoren oplegde. Volgens Irans eigen statistiekbureau liep de inflatie op tot boven de 90 procent op jaarbasis, met voedselprijzen die meer dan verdubbelden. De Amerikaanse zeeblokkade drukte de olie-export tijdelijk naar nul; het IMF voorziet dit jaar een krimp van ruim 7 procent.',
    why: 'Washington gokt erop dat economische druk Teheran murw maakt — de gewone Iraniër betaalt nu al de prijs.',
    pubDate: '2026-12-02T12:00:00Z',
    added: '2026-12-05T05:13:00Z',
  },
  {
    title: 'Chinees MiniMax lanceert biljoenenmodel M4 dat op Huawei-chips draait',
    link: 'https://thenextweb.com/news/minimax-m4-2-7-trillion-model-huawei-ascend-chips',
    source: 'The Next Web',
    summary: 'Het Chinese AI-bedrijf MiniMax heeft M4 uitgebracht, een model met 2,7 biljoen parameters dat is geoptimaliseerd voor Huawei\'s Ascend-chips in plaats van die van Nvidia. MiniMax claimt dat M4 op de Ascend 950DT sneller draait dan kleinere concurrenten op Nvidia-hardware — claims die niet onafhankelijk zijn geverifieerd. Het lijkt het eerste grote Chinese model van deze generatie sinds de aangescherpte Amerikaanse exportregels van 19 november, en toont hoe China om de chipbeperkingen heen probeert te werken.',
    why: 'China\'s antwoord op de chipsancties: een topmodel dat bewust op eigen hardware draait.',
    pubDate: '2026-12-03T12:00:00Z',
    added: '2026-12-04T05:13:00Z',
  },
];
