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
    title: 'Opnieuw zware Russische aanval op Oekraïne: zeker twaalf doden, stuwdam geraakt',
    link: 'https://www.rte.ie/news/world/2026/1205/1601776-ukraine-russia-talks/',
    source: 'RTÉ',
    summary: 'Bij een nieuwe grootschalige Russische aanval met raketten en drones op Kyiv en andere steden kwamen zeker twaalf mensen om; ook een stuwdam aan de Dnipro werd geraakt. Het is er weer een in een reeks zware aanvallen deze week. Op het diplomatieke vlak zegt het Kremlin dat Europese landen eerst duidelijk moeten maken waar ze staan over vredesgesprekken, terwijl de door de VS bemiddelde onderhandelingen tot nu toe geen doorbraak opleverden.',
    why: 'Het Russische winteroffensief tegen steden en infrastructuur houdt aan — terwijl de diplomatie vastloopt.',
    pubDate: '2026-12-05T12:00:00Z',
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
  {
    title: 'Nvidia-topman Huang onder vuur in Congres over naar China doorgesluisde AI-chips',
    link: 'https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html',
    source: 'CNBC',
    summary: 'Volgens Amerikaanse Congresleden heeft Nvidia-topman Jensen Huang tijdens besloten verhoren erkend dat sommige Nvidia-chips naar China zijn doorgesluisd — in tegenspraak met zijn eerdere ontkenningen. Nvidia houdt vol dat het geen chips verkocht aan klanten waarvan het dacht dat die ze zouden omleiden. Het ministerie van Justitie heeft het bedrijf gedagvaard in een onderzoek naar chipsmokkel, en de senatoren Warren en Wyden onderzoeken of Nvidia zijn boekhouding aanpaste om smokkel te verhullen. Huang getuigt deze week ook openbaar voor een Senaatscommissie.',
    why: 'De vraag of Amerikaanse topchips tóch in China belanden raakt de kern van de tech-koude oorlog.',
    pubDate: '2026-12-02T12:00:00Z',
    added: '2026-12-03T05:13:00Z',
  },
];
