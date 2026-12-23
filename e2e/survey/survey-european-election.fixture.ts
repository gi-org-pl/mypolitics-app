// A whole quiz in the shapes the API sends it: the survey of
// GET /v1/survey/{slug} and the list of GET /v1/survey/{id}/result-sections.
// It is the European election quiz of 2024: thirty questions in five
// categories, whose answers feed seven committees and five attitudes, so that
// a scenario can take it from its address to the result.

const SURVEY_ID = "664b9e84-21aa-4a90-8007-ed7bdd000000";

export const EUROPEAN_ELECTION_SLUG = "eurowyborczy-2024";
export const EUROPEAN_ELECTION_NAME =
  "#EuroWyborczy2024. Test poglądów na wybory europarlamentarne";

const CATEGORIES = {
  system: { id: "664b9efe-21aa-4a90-8007-ed7c3a000000", name: "Ustrój" },
  energy: { id: "664b9f06-21aa-4a90-8007-ed7c3c000000", name: "Energetyka" },
  climate: { id: "664b9f0a-21aa-4a90-8007-ed7c3e000000", name: "Klimat" },
  migration: { id: "664b9f0f-21aa-4a90-8007-ed7c40000000", name: "Migracja" },
  defence: { id: "664b9f14-21aa-4a90-8007-ed7c42000000", name: "Obronność" },
};

const ORIENTATIONS = {
  proEuro: {
    id: "664b9ebc-21aa-4a90-8007-ed7c2d000000",
    type: "IDEOLOGY",
    generalName: "Pro-Euro",
    color: "22",
    logoUrl: "fa-euro-sign",
    description:
      "Postawa przychylna Unii Europejskiej: uważa członkostwo Polski za korzystne i popiera wspólne europejskie rozwiązania w polityce, gospodarce i bezpieczeństwie.",
  },
  antiEuro: {
    id: "664b9ec0-21aa-4a90-8007-ed7c2e000000",
    type: "IDEOLOGY",
    generalName: "Anty-Euro",
    color: "27",
    logoUrl: "mp-euro-slash",
    description:
      "Postawa krytyczna wobec Unii Europejskiej: uważa, że członkostwo przynosi Polsce więcej kosztów niż korzyści, i sprzeciwia się wspólnym europejskim rozwiązaniom.",
  },
  federalism: {
    id: "664b9ecb-21aa-4a90-8007-ed7c30000000",
    type: "IDEOLOGY",
    generalName: "Federalizm",
    color: "35",
    logoUrl: "mp-eu-stars",
    description:
      "Pogląd, że Unia Europejska powinna zmierzać w stronę federacji: z silniejszymi wspólnymi instytucjami, większą rolą Parlamentu Europejskiego i decyzjami podejmowanymi wspólnie.",
  },
  paneuropeanism: {
    id: "664b9ed3-21aa-4a90-8007-ed7c33000000",
    type: "IDEOLOGY",
    generalName: "Paneuropeizm",
    color: "20",
    logoUrl: "mp-paneuropean",
    description:
      "Idea jedności Europy ponad podziałami narodowymi: wspólnej tożsamości, współpracy i solidarności państw europejskich, z Unią jako jej najważniejszym wyrazem.",
  },
  euroscepticism: {
    id: "664b9ee0-21aa-4a90-8007-ed7c34000000",
    type: "IDEOLOGY",
    generalName: "Eurosceptycyzm",
    color: "14",
    logoUrl: "mp-eu-stars-slash",
    description:
      "Pogląd, że integracja europejska zaszła za daleko: państwa powinny odzyskać kompetencje przekazane Unii, a decyzje podejmować przede wszystkim na poziomie narodowym.",
  },
  pis: {
    id: "664b9ea1-21aa-4a90-8007-ed7c14000000",
    type: "PARTY",
    generalName: "Prawo i Sprawiedliwość",
    color: "#263778",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-pis.40dc337e.svg",
    description:
      "Komitet partii Prawo i Sprawiedliwość, kierowanej przez Jarosława Kaczyńskiego, o orientacji narodowo-konserwatywnej. W Parlamencie Europejskim jej posłowie należą do frakcji Europejskich Konserwatystów i Reformatorów.",
  },
  ko: {
    id: "664b9ea5-21aa-4a90-8007-ed7c15000000",
    type: "PARTY",
    generalName: "Koalicja Obywatelska",
    color: "#004494",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-ko.1083124a.svg",
    description:
      "Komitet kierowany przez Platformę Obywatelską Donalda Tuska, wraz z Nowoczesną, Inicjatywą Polską i Zielonymi. Ugrupowanie centrowe i proeuropejskie, związane z Europejską Partią Ludową.",
  },
  confederation: {
    id: "664b9ea9-21aa-4a90-8007-ed7c16000000",
    type: "PARTY",
    generalName: "Konfederacja",
    color: "#122847",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-konfederacja.908ef936.webp",
    description:
      "Komitet Konfederacja Wolność i Niepodległość, tworzony przez Nową Nadzieję i Ruch Narodowy. Łączy wolnorynkowe poglądy gospodarcze z konserwatyzmem społecznym i krytyczną oceną pogłębiania integracji europejskiej.",
  },
  left: {
    id: "664b9ead-21aa-4a90-8007-ed7c2a000000",
    type: "PARTY",
    generalName: "Lewica",
    color: "#BB0B2E",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-nowa-lewica.dfad743f.webp",
    description:
      "Komitet Lewicy, którego głównym ugrupowaniem jest Nowa Lewica. W polityce europejskiej akcentuje sprawy socjalne, prawa pracownicze i ochronę klimatu.",
  },
  thirdWay: {
    id: "664b9eb1-21aa-4a90-8007-ed7c2c000000",
    type: "PARTY",
    generalName: "Trzecia Droga",
    color: "#3A5264",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-trzecia-droga.4438fe23.svg",
    description:
      "Koalicja Polski 2050 Szymona Hołowni i Polskiego Stronnictwa Ludowego, ugrupowań o profilu centrowym. Wystartowała też w wyborach parlamentarnych w 2023 roku.",
  },
  polexit: {
    id: "664fcaca-21aa-4a90-8007-f8edf6000000",
    type: "PARTY",
    generalName: "PolExit",
    color: "#27B04A",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-polexit.cb370f2d.webp",
    description:
      "Partia zwolenników wyjścia Polski z Unii Europejskiej, założona w 2019 roku, kierowana przez Stanisława Żółtka. Głównym postulatem jest opuszczenie Unii i odzyskanie pełnej suwerenności.",
  },
  nonPartisans: {
    id: "664fcb8c-21aa-4a90-8007-f8ee66000000",
    type: "PARTY",
    generalName: "Bezpartyjni Samorządowcy",
    color: "#342D56",
    logoUrl:
      "https://assets.mypolitics.pl/assets/library/party-bezpartyjni-samorzadowcy.d515a2a1.webp",
    description:
      "Ruch samorządowców i lokalnych działaczy, który wyrósł z Dolnego Śląska. Odwołuje się do doświadczenia samorządowego i stawia na swobodę przedsiębiorczości.",
  },
};

type CategoryKey = keyof typeof CATEGORIES;
type OrientationKey = keyof typeof ORIENTATIONS;

const COMMITTEES: OrientationKey[] = [
  "pis",
  "ko",
  "confederation",
  "left",
  "thirdWay",
  "polexit",
  "nonPartisans",
];
const ATTITUDES: OrientationKey[] = [
  "proEuro",
  "antiEuro",
  "federalism",
  "paneuropeanism",
  "euroscepticism",
];

// Every question: its category, its statement, and the orientations that
// agreeing and disagreeing with it feed.
const QUESTIONS: [CategoryKey, string, OrientationKey[], OrientationKey[]][] = [
  [
    "system",
    "Polska powinna wejść do strefy Euro",
    ["proEuro"],
    ["antiEuro", "pis", "confederation", "polexit", "nonPartisans", "thirdWay"],
  ],
  [
    "system",
    "UE powinna mieć możliwość nakładania własnych podatków",
    ["federalism", "ko", "left"],
    [
      "euroscepticism",
      "pis",
      "confederation",
      "thirdWay",
      "polexit",
      "nonPartisans",
    ],
  ],
  [
    "system",
    "Decyzje związane z polityką zagraniczną powinny na szczeblu UE być podejmowane wyłącznie jednomyślnie",
    ["pis", "polexit", "nonPartisans", "thirdWay", "confederation"],
    ["ko", "left"],
  ],
  [
    "system",
    "Prawo UE powinno przestać mieć pierwszeństwo nad prawem krajowym",
    ["euroscepticism", "polexit", "nonPartisans", "confederation"],
    ["federalism", "ko", "left"],
  ],
  [
    "system",
    "UE w obecnej formie stanowi zagrożenie dla suwerenności państw członkowskich",
    ["euroscepticism", "pis", "confederation", "polexit", "nonPartisans"],
    ["federalism", "paneuropeanism", "ko", "left"],
  ],
  [
    "system",
    "W całej UE powinna obowiązywać taka sama płaca minimalna",
    ["left"],
    ["ko", "confederation", "polexit", "nonPartisans", "thirdWay"],
  ],
  [
    "energy",
    "UE powinna dążyć do pełnej niezależności energetycznej",
    ["left", "thirdWay", "confederation", "polexit"],
    ["pis", "nonPartisans"],
  ],
  [
    "energy",
    "Należy jak najszybciej odejść od paliw kopalnych w całej UE",
    ["left"],
    ["pis", "confederation", "polexit", "nonPartisans"],
  ],
  [
    "energy",
    "UE powinna móc ingerować w politykę energetyczną państw członkowskich",
    ["federalism", "ko", "left"],
    [
      "euroscepticism",
      "pis",
      "confederation",
      "polexit",
      "nonPartisans",
      "thirdWay",
    ],
  ],
  [
    "energy",
    "Energia jądrowa powinna być priorytetowo uwzględniona w europejskiej transformacji energetycznej",
    ["pis", "ko", "confederation", "thirdWay", "polexit", "left"],
    ["nonPartisans"],
  ],
  [
    "energy",
    "UE powinna obligatoryjnie wymagać instalacji fotowoltaicznych przy budowie nowych budynków",
    ["left"],
    ["pis", "confederation", "thirdWay", "polexit", "nonPartisans"],
  ],
  [
    "energy",
    "UE powinna w większym stopniu dotować transformację energetyczną mniej zamożnych członków wspólnoty",
    ["ko", "left", "thirdWay", "confederation"],
    ["polexit", "nonPartisans"],
  ],
  [
    "climate",
    "UE powinna utrzymać zakaz produkcji nowych samochodów spalinowych od roku 2035",
    ["ko"],
    ["pis", "confederation", "polexit", "left", "nonPartisans"],
  ],
  [
    "climate",
    'Należy nałożyć cła na chińskie "zielone towary" takie jak fotowoltaika i elektryczne samochody w celu ochrony europejskich producentów',
    ["left", "thirdWay"],
    ["polexit", "nonPartisans"],
  ],
  [
    "climate",
    "Priorytetem dla UE powinna być walka ze zmianami klimatu",
    ["ko", "left", "thirdWay"],
    ["pis", "confederation", "polexit", "nonPartisans"],
  ],
  [
    "climate",
    "Czy popierasz cel Zielonego Ładu, jakim jest osiągnięcie neutralności klimatycznej UE do roku 2050?",
    ["ko", "left", "thirdWay"],
    ["pis", "confederation", "polexit", "nonPartisans"],
  ],
  [
    "climate",
    "UE powinna wymagać tworzenia stref czystego transportu w największych miastach krajów członkowskich",
    ["left"],
    ["pis", "confederation", "polexit"],
  ],
  [
    "climate",
    "UE powinna zapewniać młodym darmowe przejazdy koleją",
    ["left", "thirdWay"],
    ["confederation", "polexit", "nonPartisans"],
  ],
  [
    "migration",
    "Państwa członkowskie powinny zachować pełną suwerenność w zakresie polityki imigracyjnej",
    [
      "euroscepticism",
      "pis",
      "ko",
      "confederation",
      "thirdWay",
      "polexit",
      "nonPartisans",
    ],
    ["federalism", "left"],
  ],
  [
    "migration",
    "Migranci powinni być relokowani między państwami członkowskimi UE w ramach paktu migracyjnego",
    [],
    ["pis", "ko", "confederation", "thirdWay", "polexit", "nonPartisans"],
  ],
  [
    "migration",
    "UE powinna dotować programy integracyjne uczące migrantów języków, kultury i wartości państw członkowskich",
    ["left", "thirdWay"],
    ["pis", "confederation", "polexit", "nonPartisans"],
  ],
  [
    "migration",
    "UE powinna udzielać wsparcia finansowego krajom przyjmujących najwięcej uchodźców",
    ["ko", "left", "thirdWay"],
    ["pis", "confederation", "polexit"],
  ],
  [
    "migration",
    "Polska powinna być zwolniona z obligatoryjnej relokacji migrantów za przyjęcie wielu uchodźców z Ukrainy",
    [
      "pis",
      "ko",
      "confederation",
      "left",
      "thirdWay",
      "polexit",
      "nonPartisans",
    ],
    [],
  ],
  [
    "migration",
    "UE powinna zachęcać do migracji wysoko wykwalifikowanych specjalistów",
    ["polexit", "left", "nonPartisans", "thirdWay"],
    ["pis", "confederation"],
  ],
  [
    "defence",
    "Należy utworzyć wspólną armię UE",
    ["federalism", "paneuropeanism", "ko", "left"],
    [
      "euroscepticism",
      "pis",
      "confederation",
      "thirdWay",
      "polexit",
      "nonPartisans",
    ],
  ],
  [
    "defence",
    "UE powinna w większym stopniu wspierać finansowo obronność Ukrainy",
    ["pis", "ko", "left", "thirdWay", "confederation"],
    ["polexit", "nonPartisans"],
  ],
  [
    "defence",
    "Polska powinna wspierać jak najszybsze dołączenie Ukrainy do UE",
    ["pis", "ko", "left", "thirdWay"],
    ["confederation", "polexit", "nonPartisans"],
  ],
  [
    "defence",
    "UE powinna wspierać finansowo obronność krajów graniczących z wrogimi państwami",
    ["pis", "ko", "left", "thirdWay", "confederation", "nonPartisans"],
    ["polexit"],
  ],
  [
    "defence",
    "W przypadku ataku na jakiekolwiek państwo UE, np. Estonię i Łotwę, wszystkie kraje członkowskie powinny obligatoryjnie wysłać swoje wojska na pomoc",
    ["federalism", "paneuropeanism", "pis", "ko", "left"],
    ["euroscepticism", "nonPartisans"],
  ],
  [
    "defence",
    "W przypadku sytuacji podobnych do kryzysu na granicy polsko-białoruskiej, kraje członkowskie UE powinny bezwzględnie bronić granic",
    ["pis", "ko", "confederation", "thirdWay", "polexit", "nonPartisans"],
    [],
  ],
];

const toIds = (keys: readonly OrientationKey[]) =>
  keys.map((key) => ORIENTATIONS[key].id);

// An identifier for the questions, answers, axes and sections of the quiz,
// which nothing else names.
const toId = (kind: number, index: number) =>
  `664b9e84-21aa-4a90-8${String(kind).padStart(3, "0")}-${String(index).padStart(12, "0")}`;

const AXIS_ID = toId(3, 0);

const toQuestion = (
  [category, text, supporting, opposing]: (typeof QUESTIONS)[number],
  index: number,
) => {
  const id = toId(1, index);

  return {
    id,
    surveyId: SURVEY_ID,
    categoryId: CATEGORIES[category].id,
    text,
    explanation: null,
    answerType: "AGREE_OR_DISAGREE",
    status: "LIVE",
    possibleAnswers: [
      { text: "Zdecydowanie za", weight: 2, orientationIds: toIds(supporting) },
      { text: "Częściowo za", weight: 1, orientationIds: toIds(supporting) },
      { text: "Częściowo przeciw", weight: 1, orientationIds: toIds(opposing) },
      {
        text: "Zdecydowanie przeciw",
        weight: 2,
        orientationIds: toIds(opposing),
      },
    ].map((answer, answerIndex) => ({
      ...answer,
      id: toId(2, index * 10 + answerIndex),
      type: "CUSTOM",
      questionId: id,
    })),
  };
};

export const europeanElectionSurveyFixture = {
  id: SURVEY_ID,
  slugs: [EUROPEAN_ELECTION_SLUG],
  title: EUROPEAN_ELECTION_NAME,
  description:
    "Nadchodzą wybory europarlamentarne! Nie wiesz na kogo zagłosować? Sprawdź quiz na wybory europarlamentarne, test poglądów który pozwoli ci określić do kogo jest Ci najbliżej. Wykonanie quizu zajmie Ci tylko 10 minut!",
  createdAt: "2024-05-20T19:00:00.000Z",
  type: "OFFICIAL",
  isPublic: true,
  logoUrl: null,
  imageUrl: null,
  averageFinishTime: 10,
  projectId: "664b9e84-21aa-4a90-8007-ed7bdd000001",
  version: null,
  algorithm: "default",
  authors: [],
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  orientations: Object.values(ORIENTATIONS).map((orientation) => ({
    ...orientation,
    avatar: null,
    explanation: null,
    longDescription: null,
    slogan: null,
    website: null,
    isHidden: false,
    isOfficial: false,
    linkedOrientations: [],
    surveyId: SURVEY_ID,
  })),
  categories: Object.values(CATEGORIES).map((category) => ({
    ...category,
    weight: 1,
    isHidden: false,
  })),
  axis: [
    {
      id: AXIS_ID,
      description: "Federalizm-Eurosceptycyzm",
      type: "axis",
      positiveOrientations: toIds(["euroscepticism"]),
      negativeOrientations: toIds(["federalism"]),
      name: "Federalizm-Eurosceptycyzm",
      categoryId: null,
      isMain: false,
    },
  ],
  questions: QUESTIONS.map(toQuestion),
};

const toSection = (
  type: string,
  column: "start" | "end",
  position: number,
  content: {
    orientations?: OrientationKey[];
    axisIds?: string[];
    config?: { key: string; value: string | number }[];
    copies?: { key: string; value: string }[];
  },
) => ({
  id: toId(4, position),
  type,
  position,
  column,
  orientationIds: toIds(content.orientations ?? []),
  axisIds: content.axisIds ?? [],
  config: content.config ?? [],
  copies: content.copies ?? [],
});

export const europeanElectionSectionsFixture = [
  toSection("header", "start", 0, {
    orientations: COMMITTEES,
  }),
  toSection("horizontal_bar", "start", 1, {
    orientations: COMMITTEES,
    config: [{ key: "visibleRows", value: 7 }],
    copies: [{ key: "title", value: "Komitety wyborcze" }],
  }),
  toSection("horizontal_bar", "start", 2, {
    orientations: ATTITUDES,
    config: [{ key: "visibleRows", value: 5 }],
    copies: [
      { key: "title", value: "Ideologie" },
      {
        key: "description",
        value:
          "Pokazujemy, jak blisko Twoich odpowiedzi jest każda z pięciu postaw wobec Unii Europejskiej. Im dłuższy pasek, tym więcej Twoich odpowiedzi wskazuje na tę postawę.",
      },
    ],
  }),
  toSection("horizontal_bar", "end", 3, {
    orientations: COMMITTEES,
    config: [{ key: "groupBy", value: "category" }],
    copies: [{ key: "title", value: "Kategorie" }],
  }),
  toSection("double_axis", "end", 4, {
    axisIds: [AXIS_ID],
    copies: [
      {
        key: "description",
        value:
          "Oś pokazuje, czy Twoje poglądy są bliższe Federalizmowi, czy Eurosceptycyzmowi.",
      },
    ],
  }),
];
