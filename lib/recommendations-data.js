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
    title: 'Trump: VS "wint de oorlog" met Iran en houdt troepen in de regio; blokkade Hormuz gaat door',
    link: 'https://www.cnbc.com/2026/12/10/us-iran-war-trump-hormuz.html',
    source: 'CNBC',
    summary: 'President Trump zegt dat de VS "bezig is de oorlog met Iran te winnen" en daarom zijn troepen niet terughaalt; Iran mag wat hem betreft nooit een kernwapen krijgen. Het Amerikaanse Centcom houdt de zeeblokkade tegen Iran in stand en probeert de Straat van Hormuz open te houden, waar opnieuw tankers door zeemijnen werden geraakt. Teheran houdt vol dat Washington Iran niet heeft verslagen; minister Araghchi waarschuwt dat de impasse van "geen oorlog, geen vrede" onhoudbaar is en zinspeelt op een koerswijziging rond kernwapens. Irak biedt aan te bemiddelen.',
    why: 'De negen maanden oude VS-Iran-oorlog verhardt: geen aftocht, een blijvende blokkade en hernieuwd nucleair risico.',
    pubDate: '2026-12-10T12:00:00Z',
    added: '2026-12-11T05:13:00Z',
  },
  {
    title: 'Poetin op jaarlijkse persconferentie: inname Donetsk "onvermijdelijk", opnieuw nucleair machtsvertoon',
    link: 'https://www.ctvnews.ca/world/russia-ukraine-war/article/putin-boasts-about-russias-gains-in-ukraine-and-its-nuclear-arsenal-in-his-year-end-news-conference/',
    source: 'CTV News',
    summary: 'Op zijn jaarlijkse eindejaarspersconferentie noemde de Russische president Poetin de verovering van de hele regio Donetsk "onvermijdelijk"; de strijd stopt volgens hem pas als Oekraïense troepen zich terugtrekken. Oekraïne houdt naar zijn zeggen nog zo\'n 8 procent van Donetsk, tegen 18 procent begin dit jaar. Een einddatum voor de oorlog gaf hij niet. Poetin pochte uitgebreid over het Russische kernwapenarsenaal — "vele malen groter dan dat van alle NAVO-landen samen" — en zei Europa niet te willen aanvallen, maar wel "een tegenstander betrouwbaar te kunnen vernietigen".',
    why: 'Geen einddatum, wél nucleair machtsvertoon: Poetin mikt op doorvechten, niet op een snelle deal.',
    pubDate: '2026-12-10T12:00:00Z',
    added: '2026-12-10T15:13:00Z',
  },
  {
    title: 'VS klaagt Chinese topman aan voor smokkel van Nvidia-chips naar China',
    link: 'https://www.pbs.org/newshour/nation/chinese-ceo-working-on-behalf-of-megaspeed-diverted-nvidia-ai-chips-to-china-u-s-indictment-alleges',
    source: 'PBS NewsHour',
    summary: 'Het Amerikaanse ministerie van Justitie heeft de Chinese ondernemer Shuwei "Sam" Shao aangeklaagd omdat hij het in Singapore gevestigde Megaspeed zou hebben geholpen geavanceerde Nvidia-chips illegaal naar China te sluizen — onder meer naar een conglomeraat met banden met het Chinese leger. Shao wordt drie samenzweringsmisdrijven (schending van exportregels, smokkel en fraude) ten laste gelegd, samen goed voor maximaal 30 jaar cel. De zaak bouwt voort op een aanklacht uit maart over een schema van 2,5 miljard dollar aan servers met Nvidia-chips. Nvidia zelf wordt niets verweten, maar is wel als getuige gedagvaard.',
    why: 'Hard bewijs dat Amerikaanse topchips via omwegen in China belanden — precies waar de exportoorlog om draait.',
    pubDate: '2026-12-08T12:00:00Z',
    added: '2026-12-09T05:13:00Z',
  },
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
];
