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
    title: 'Amerikaans Congres loodst wet door die wapenverkoop aan Taiwan versnelt',
    link: 'https://focustaiwan.tw/politics/202612170012',
    source: 'Focus Taiwan',
    summary: 'Het Amerikaanse Huis van Afgevaardigden heeft de zogeheten PORCUPINE Act aangenomen, die nu naar president Trump gaat voor ondertekening. De wet, die de Senaat eerder al passeerde, verkort de termijn waarin het Congres goedgekeurde wapenverkopen aan Taiwan toetst van 30 naar 15 dagen, zodat leveringen sneller kunnen doorgaan. De stap komt terwijl een al door het Congres goedgekeurd wapenpakket van 14 miljard dollar voor Taiwan nog altijd stilligt: Trump houdt het sinds zijn ontmoeting met de Chinese president Xi in mei "in de wacht". Peking ziet Amerikaanse wapenleveranties aan het eiland als inmenging.',
    why: 'Washington maakt de weg vrij voor snellere wapensteun aan Taiwan — een gevoelig signaal richting Peking, net nu Trump en Xi toenadering zoeken.',
    pubDate: '2026-12-17T12:00:00Z',
    added: '2026-12-19T15:13:00Z',
  },
  {
    title: 'Rusland kondigt drie feestdagen-bestanden met Oekraïne aan; gedoe over de Zwarte Zee',
    link: 'https://www.usnews.com/news/world/articles/2026-12-17/russia-says-holiday-ceasefires-with-ukraine-will-extend-to-black-sea',
    source: 'U.S. News',
    summary: 'Op aandringen van Trump hebben Rusland en Oekraïne afgesproken tussen 24 december en 8 januari drie afzonderlijke staakt-het-vurens van 48 uur aan te houden — rond het westerse kerstfeest, Nieuwjaar en het orthodoxe kerstfeest. Oekraïne zegt ze te zullen respecteren, maar houdt het recht voor op schendingen te reageren. Kremlin-woordvoerder Peskov sloot de Zwarte Zee eerst uit, maar zei later diezelfde dag dat het bestand daar wél geldt, mits Oekraïne er geen aanvallen uitvoert; over een echt maritiem bestand wordt volgens hem nog niet serieus onderhandeld. Moskou waarschuwt onmiddellijk terug te slaan bij een schending.',
    why: 'De eerste concrete wapenstilstand sinds maanden — maar het heen-en-weer over de Zwarte Zee laat zien hoe broos de afspraak is.',
    pubDate: '2026-12-17T18:00:00Z',
    added: '2026-12-19T05:13:00Z',
  },
  {
    title: 'Minister Lutnick onder vuur in Senaat om naar China gesmokkelde Nvidia-chips',
    link: 'https://www.npr.org/2026/12/18/nx-s1-6084106/commerce-secretary-lutnick-faced-tough-questions-in-senate-over-nvidia-chips',
    source: 'NPR',
    summary: 'Handelsminister Howard Lutnick kreeg in een verhitte Senaatshoorzitting van beide partijen kritiek omdat zijn ministerie de illegale uitvoer van Nvidia\'s AI-chips naar China onvoldoende zou hebben tegengehouden. Lutnick erkende dat er chips zijn gesmokkeld ("Smokkel gebeurt nu eenmaal"), maar wees de verantwoordelijkheid van zich af en zei de exportregels juist te hebben aangescherpt. Hij verwacht dat het bedrijf Megaspeed, dat chips naar China zou hebben doorgesluisd, "zeer binnenkort" wordt aangeklaagd. Senatoren benadrukten dat het onderzoek doorgaat.',
    why: 'De chipsmokkel-affaire bereikt Washington: de minister zelf moet zich verantwoorden terwijl aanklachten dreigen.',
    pubDate: '2026-12-18T12:00:00Z',
    added: '2026-12-19T05:13:00Z',
  },
  {
    title: 'Vier Amerikaanse staten klagen negen AI-bedrijven aan en eisen veiligheidskeuringen vooraf',
    link: 'https://www.cnbc.com/2026/12/16/four-states-sue-anthropic-openai-meta-spacex-over-safety-concerns.html',
    source: 'CNBC',
    summary: 'Vier Amerikaanse staten — Rhode Island, Kentucky, New Hampshire en New Mexico — hebben woensdag een rechtszaak aangespannen tegen negen AI-bedrijven, waaronder Anthropic, OpenAI, Meta, Alphabet (Google) en SpaceX, plus de Chinese bedrijven Alibaba, DeepSeek, Moonshot en Z.ai. De staten willen dat een rechter onafhankelijke veiligheidskeuringen door derden verplicht stelt voordat de meest geavanceerde "high-risk"-modellen worden uitgebracht, en vragen een voorlopige voorziening om "onredelijk gevaarlijke praktijken" stil te leggen tot een toezichthouder groen licht geeft. Ook eisen ze incidentmeldingen, aansprakelijkheid voor schade en bescherming van klokkenluiders. De zaak vraagt niet om boetes of om een verbod op gangbare commerciële modellen.',
    why: 'Toezicht op AI verschuift naar de rechtszaal: staten proberen via de rechter veiligheidskeuringen af te dwingen waar federale wetgeving nog op zich laat wachten.',
    pubDate: '2026-12-16T18:00:00Z',
    added: '2026-12-17T05:13:00Z',
  },
  {
    title: 'Iran zegt blokkade te gaan doorbreken en beveelt aanvallen op Amerikaanse marineschepen',
    link: 'https://www.al-monitor.com/originals/2026/12/iran-vows-break-us-naval-blockade-least-4-ships-attacked-hormuz',
    source: 'Al-Monitor',
    summary: 'Volgens de secretaris van Irans Hoge Veiligheidsraad, Mohsen Rezaei, heeft Teheran zijn strijdkrachten opgedragen de Amerikaanse zeeblokkade te doorbreken en Amerikaanse marineschepen aan te vallen die binnen een niet nader genoemde afstand van Iraanse schepen komen. Rezaei dreigde ook doelen te raken "waar ook ter wereld" van waaruit Amerikaanse of Israëlische vliegtuigen Iran aanvallen. Rond de Straat van Hormuz nemen aanvallen op koopvaardijschepen toe; een Indiase zeeman kwam om toen een tanker werd geraakt. Het Amerikaanse Centcom zegt sinds de herinvoering van de blokkade ruim 170 schepen te hebben teruggestuurd.',
    why: 'Iran gaat van verdedigen naar uitdagen: een direct dreigement tegen Amerikaanse oorlogsschepen tilt het conflict naar een gevaarlijker niveau.',
    pubDate: '2026-12-14T12:00:00Z',
    added: '2026-12-16T05:13:00Z',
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
];
