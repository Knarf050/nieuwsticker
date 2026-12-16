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
    title: 'Iran zegt blokkade te gaan doorbreken en beveelt aanvallen op Amerikaanse marineschepen',
    link: 'https://www.al-monitor.com/originals/2026/12/iran-vows-break-us-naval-blockade-least-4-ships-attacked-hormuz',
    source: 'Al-Monitor',
    summary: 'Volgens de secretaris van Irans Hoge Veiligheidsraad, Mohsen Rezaei, heeft Teheran zijn strijdkrachten opgedragen de Amerikaanse zeeblokkade te doorbreken en Amerikaanse marineschepen aan te vallen die binnen een niet nader genoemde afstand van Iraanse schepen komen. Rezaei dreigde ook doelen te raken "waar ook ter wereld" van waaruit Amerikaanse of Israëlische vliegtuigen Iran aanvallen. Rond de Straat van Hormuz nemen aanvallen op koopvaardijschepen toe; een Indiase zeeman kwam om toen een tanker werd geraakt. Het Amerikaanse Centcom zegt sinds de herinvoering van de blokkade ruim 170 schepen te hebben teruggestuurd.',
    why: 'Iran gaat van verdedigen naar uitdagen: een direct dreigement tegen Amerikaanse oorlogsschepen tilt het conflict naar een gevaarlijker niveau.',
    pubDate: '2026-12-14T12:00:00Z',
    added: '2026-12-16T05:13:00Z',
  },
  {
    title: 'Nvidia stopt nu ook met levering van wél-toegestane AI-chips aan China',
    link: 'https://www.cnbc.com/2026/12/15/nvidia-halts-china-shipments-of-ai-chips-that-comply-with-us-export-rules-sources-say.html',
    source: 'CNBC',
    summary: 'Nvidia heeft volgens Reuters de levering aan China stilgelegd van vier AI-chips die het onder de Amerikaanse exportregels nog wél mag verkopen — waaronder de L20 en de RTX Pro 5000 en 6000D, bedoeld om AI-modellen te draaien en kleinere te trainen. De stap volgt op de reeks onderzoeken naar topman Jensen Huang over het doorsluizen van krachtigere chips naar China. Amerikaanse senatoren verwijten minister Lutnick dat hij hun verzoek om exportvergunningen te pauzeren negeerde.',
    why: 'Nvidia trekt zich nu ook terug uit wat nog mág — een teken hoe diep het chipdossier het bedrijf in de verdediging duwt.',
    pubDate: '2026-12-15T12:00:00Z',
    added: '2026-12-16T05:13:00Z',
  },
  {
    title: 'G20-top in Miami: Poetin bepleit per video vredesoverleg, handel en AI hoog op de agenda',
    link: 'https://www.france24.com/en/americas/20261214-trump-calls-for-respect-for-putin-as-uk-vows-to-confront-russian-leader-at-g20',
    source: 'France 24',
    summary: 'Op de G20-top in Miami, met gastheer Trump, sprak de Russische president Poetin de leiders via een videoverbinding toe: hij zei bereid te zijn met Oekraïne, de VS en Europa aan een regeling te werken, maar ontkende dat Rusland Oekraïne is binnengevallen. Oekraïne, geen G20-lid, was niet uitgenodigd; Zelensky verwijt Washington het tegenhouden van luchtverdediging. Trump riep op tot "respect" voor Poetin, terwijl Europese leiders hem juist wilden confronteren. Handel, AI-governance en de oorlog met Iran stonden eveneens op de agenda; met Xi mikt Trump op een handelsbestand.',
    why: 'Een zeldzaam G20-podium waar de grootmachten elkaar treffen — met Oekraïne, handel én AI tegelijk op tafel.',
    pubDate: '2026-12-14T12:00:00Z',
    added: '2026-12-15T05:13:00Z',
  },
  {
    title: 'Tweepartijdig wetsvoorstel in VS zou overheid macht geven AI-modellen tegen te houden',
    link: 'https://semafor.com/article/12/14/2026/bipartisan-proposal-could-block-ai-models',
    source: 'Semafor',
    summary: 'Een nieuw tweepartijdig wetsvoorstel in de Amerikaanse Senaat zou het ministerie van Handel de bevoegdheid geven om de uitrol van bepaalde AI-modellen te onderzoeken en zo nodig tegen te houden. De regels zouden alleen gelden voor ontwikkelaars van gesloten modellen boven bepaalde drempels qua omzet of uitgaven aan rekenkracht, zodat kleinere start-ups en opensource-ontwikkelaars buiten schot blijven. Het voorstel komt kort nadat Microsoft en topmannen van AI-labs opriepen tot wettelijke grenzen — en terwijl de regering-Trump juist waarschuwt dat afremmen China in de kaart speelt.',
    why: 'Van oproepen naar wetgeving: voor het eerst ligt er een concreet plan om de overheid modellen te laten blokkeren.',
    pubDate: '2026-12-14T12:00:00Z',
    added: '2026-12-14T15:13:00Z',
  },
  {
    title: 'Eisenkot volgt Netanyahu op als premier van Israël na nipte Knesset-stem',
    link: 'https://www.nbcnews.com/world/middle-east/gadi-eisenkot-key-vote-israels-new-leader-netanyahu-rcna612331',
    source: 'NBC News',
    summary: 'De voormalige legerchef Gadi Eisenkot is beëdigd als de vijftiende premier van Israël en maakt daarmee een einde aan het tijdperk-Netanyahu. Hij won donderdag een cruciale vertrouwensstemming in de Knesset met 58 tegen 50 stemmen en leidt een minderheidsregering met partijen uit het hele politieke spectrum. De ultraorthodoxe UTJ brak met Netanyahu en stapt voor het eerst in 27 jaar in een kabinet dat niet door Likud wordt geleid. Netanyahu, de langstzittende premier van het land, verdwijnt naar de oppositie.',
    why: 'Het einde van het langdurige bewind-Netanyahu kan Israëls koers — binnenlands én in de regio — ingrijpend verschuiven.',
    pubDate: '2026-12-10T12:00:00Z',
    added: '2026-12-12T15:13:00Z',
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
