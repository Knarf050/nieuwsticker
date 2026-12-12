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
    title: 'Poetin stemt in met "feestdagenbestand" in Oekraïne; Zelensky steunt het, grote gevangenenruil op komst',
    link: 'https://www.aljazeera.com/news/2026/12/11/putin-and-zelenskyy-support-proposal-for-russia-ukraine-holiday-ceasefire',
    source: 'Al Jazeera',
    summary: 'President Trump maakte bekend dat Poetin instemt met korte staakt-het-vurens rond de feestdagen: van 31 december tot 2 januari en van 6 tot 8 januari, met mogelijk ook een pauze rond 24-26 december. Het Kremlin bevestigt dat Poetin het voorstel deed; Zelensky zei na een telefoongesprek met Trump het bestand te steunen. Daarnaast zouden Rusland en Oekraïne een ruil van ruim 3.400 krijgsgevangenen hebben afgesproken. De aankondiging volgt op een van de bloedigste dagen van de oorlog; een permanent bestand wijst Poetin nog altijd af.',
    why: 'Na weken van escalatie een eerste, zij het wankele, de-escalatie — een korte adempauze, geen vrede.',
    pubDate: '2026-12-11T12:00:00Z',
    added: '2026-12-12T05:13:00Z',
  },
  {
    title: 'OpenAI brengt GPT-6.3 Astra uit: eerste model met directe beeld- en geluidsinvoer',
    link: 'https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode',
    source: 'VentureBeat',
    summary: 'OpenAI heeft GPT-6.3 Astra uitgebracht, ruim een maand na het tegenvallend ontvangen GPT-6.2. Het is het eerste OpenAI-model dat rechtstreeks geluid en video kan verwerken, met een "persistent" modus voor langlopende taken. Abonnees (Plus, Pro, Business) krijgen driemaal zoveel gebruik zonder meerprijs; de API-prijs blijft gelijk ($8 per miljoen invoer-, $40 per miljoen uitvoertokens). OpenAI claimt dat het model rivalen van Google en Anthropic verslaat op een codeer-benchmark, maar houdt dezelfde "kritieke" cyberveiligheidsclassificatie als zijn voorganger.',
    why: 'OpenAI\'s antwoord op de kritiek én op de omzetzorgen: een snelle, multimodale opvolger om gebruikers terug te winnen.',
    pubDate: '2026-12-11T12:00:00Z',
    added: '2026-12-12T05:13:00Z',
  },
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
];
