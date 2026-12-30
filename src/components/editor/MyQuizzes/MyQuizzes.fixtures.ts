import type { MyQuiz, MyQuizPreview, MyQuizzesState } from "@/types/my-quizzes";

// Fictional quizzes of one author in every status, as the Figma page "Moje
// quizy (v1)" draws them, for the stories. Orientations are emoji on their
// colours.

const HOUR = 60 * 60 * 1000;
const ago = (hours: number) =>
  new Date(Date.now() - hours * HOUR).toISOString();

const emoji = (symbol: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><text x="20" y="27" font-size="20" text-anchor="middle">${symbol}</text></svg>`,
  )}`;

const preview = (
  orientations: [string, string][],
  questionCount: number,
  resultCount?: number,
): MyQuizPreview => ({
  colors: orientations.map(([, color]) => color),
  orientations: orientations.map(([symbol, color]) => ({
    imageUrl: emoji(symbol),
    color,
  })),
  questionCount,
  resultCount,
});

export const STORY_QUIZZES: MyQuiz[] = [
  {
    id: "mq-miasto",
    source: "account",
    title: "Miasto, w którym chcę żyć",
    status: "returned",
    reviewNote:
      "Pytania 4 i 9 podpowiadają odpowiedź - zapisz je neutralnie. Wynik „Rowerzystka” nie ma opisu.",
    changedAt: ago(26),
  },
  {
    id: "mq-nowy",
    source: "device",
    status: "draft",
    changedAt: ago(0.1),
    questionCount: 0,
    orientationCount: 0,
  },
  {
    id: "mq-szkola",
    source: "device",
    title: "Szkoła marzeń",
    status: "draft",
    changedAt: ago(2),
    questionCount: 12,
    orientationCount: 4,
  },
  {
    id: "mq-klimat",
    source: "account",
    title: "Klimat i Ty",
    status: "in-review",
    changedAt: ago(72),
  },
  {
    id: "mq-samorzad",
    source: "account",
    title: "Samorząd od podszewki",
    status: "published",
    changedAt: ago(12 * 24),
  },
  {
    id: "mq-debata",
    source: "account",
    title: "Debata przy stole",
    status: "unlisted",
    changedAt: ago(30 * 24),
  },
  {
    id: "mq-sasiedzi",
    source: "account",
    title: "Moi sąsiedzi",
    status: "rejected",
    reviewNote:
      "Wyniki oceniają mieszkańców konkretnej ulicy - quiz nie może wskazywać prawdziwych osób.",
    changedAt: ago(5 * 24),
  },
  {
    id: "mq-wybory",
    source: "account",
    title: "Kogo wybrać na wójta",
    status: "removed",
    reviewNote: "Quiz agituje za jednym kandydatem.",
    changedAt: ago(40 * 24),
  },
];

// The same author with more to send, some of it with long names.
export const STORY_SEND_QUIZZES: MyQuiz[] = [
  ...STORY_QUIZZES.filter(({ id }) => id !== "mq-nowy"),
  {
    id: "mq-las",
    source: "device",
    title:
      "Czy las przy osiedlu powinien zostać parkiem, rezerwatem czy placem zabaw dla całej dzielnicy?",
    status: "draft",
    changedAt: ago(4),
    questionCount: 9,
    orientationCount: 3,
  },
  {
    id: "mq-budzet",
    source: "device",
    title: "Budżet obywatelski",
    status: "draft",
    changedAt: ago(5),
    questionCount: 14,
    orientationCount: 4,
  },
  {
    id: "mq-tydzien",
    source: "device",
    title: "Tydzień w szkole",
    status: "draft",
    changedAt: ago(6),
    questionCount: 2,
    orientationCount: 2,
  },
  {
    id: "mq-transport",
    source: "device",
    title: "Transport",
    status: "draft",
    changedAt: ago(7),
    questionCount: 16,
    orientationCount: 5,
  },
  {
    id: "mq-dziedzictwo",
    source: "account",
    title:
      "Międzypokoleniowe dziedzictwo Konstantynopolitańczykowianeczek w gminie",
    status: "returned",
    reviewNote:
      "Opisy orientacji są zbyt podobne do siebie - po teście trudno zrozumieć, czym różni się jedna od drugiej.",
    changedAt: ago(30),
  },
];

// An earlier or later version of a quiz of the account, by its number.
const storyVersion = (
  quiz: Pick<MyQuiz, "id" | "title" | "status"> & Partial<MyQuiz>,
  number: number,
  hours: number,
): MyQuiz => ({
  source: "account",
  changedAt: ago(hours),
  ...quiz,
  id: `${quiz.id}-v${number}`,
  version: {
    id: `${quiz.id}-v${number}`,
    ...(number > 1 && { previousVersionId: `${quiz.id}-v${number - 1}` }),
    createdAt: ago(hours),
  },
});

const LONG_TITLE =
  "Międzypokoleniowe dziedzictwo Konstantynopolitańczykowianeczek w gminie";

// Quizzes with versions: a draft in front of the published one, a published
// one in front of those it replaced, one that waits in front of an unlisted
// one, one never published with nothing else, and a long name.
export const STORY_VERSION_QUIZZES: MyQuiz[] = [
  storyVersion(
    {
      id: "mq-samorzad",
      source: "device",
      title: "Samorząd od podszewki",
      status: "draft",
      questionCount: 32,
      orientationCount: 5,
    },
    3,
    3,
  ),
  storyVersion(
    { id: "mq-samorzad", title: "Samorząd od podszewki", status: "published" },
    2,
    12 * 24,
  ),
  storyVersion(
    { id: "mq-samorzad", title: "Samorząd bez tajemnic", status: "replaced" },
    1,
    50 * 24,
  ),
  ...[4, 3, 2, 1].map((number) =>
    storyVersion(
      {
        id: "mq-klimat",
        title: "Klimat i Ty",
        status: number === 4 ? "published" : "replaced",
      },
      number,
      (6 - number) * 9 * 24,
    ),
  ),
  storyVersion(
    { id: "mq-dziedzictwo", title: LONG_TITLE, status: "in-review" },
    2,
    30,
  ),
  storyVersion(
    { id: "mq-dziedzictwo", title: LONG_TITLE, status: "unlisted" },
    1,
    20 * 24,
  ),
  ...STORY_QUIZZES.filter(({ id }) => id === "mq-szkola"),
];

export const STORY_PREVIEWS: Record<string, MyQuizPreview> = {
  "mq-miasto": preview(
    [
      ["🚲", "#4EB96F"],
      ["🚌", "#0092B8"],
      ["🌳", "#27B899"],
      ["🏙️", "#945BA4"],
      ["🚗", "#E54C3C"],
    ],
    18,
  ),
  "mq-nowy": preview([], 0),
  "mq-szkola": preview(
    [
      ["📚", "#945BA4"],
      ["🧪", "#00B3DB"],
      ["🎨", "#F89D37"],
      ["⚽", "#4EB96F"],
    ],
    12,
  ),
  "mq-las": preview(
    [
      ["🌲", "#27B899"],
      ["🛝", "#F89D37"],
      ["🦊", "#E54C3C"],
    ],
    9,
  ),
  "mq-budzet": preview(
    [
      ["💡", "#F89D37"],
      ["🌳", "#4EB96F"],
      ["🏀", "#E54C3C"],
      ["📖", "#945BA4"],
    ],
    14,
  ),
  "mq-tydzien": preview(
    [
      ["📅", "#00718F"],
      ["🎒", "#F89D37"],
    ],
    2,
  ),
  "mq-transport": preview(
    [
      ["🚆", "#0092B8"],
      ["🚲", "#4EB96F"],
    ],
    16,
  ),
  "mq-klimat": preview(
    [
      ["🌍", "#00718F"],
      ["♻️", "#4EB96F"],
      ["🔥", "#E54C3C"],
      ["💧", "#0092B8"],
      ["🌱", "#27B899"],
      ["⚡", "#F89D37"],
    ],
    24,
  ),
  "mq-samorzad": preview(
    [
      ["🏛️", "#00718F"],
      ["🗳️", "#E54C3C"],
      ["📢", "#F89D37"],
      ["🤝", "#4E8EAC"],
      ["📊", "#945BA4"],
    ],
    30,
    1240,
  ),
  "mq-debata": preview(
    [
      ["🍲", "#F89D37"],
      ["🗣️", "#E54C3C"],
      ["🤔", "#27B899"],
      ["😂", "#945BA4"],
    ],
    15,
    310,
  ),
  "mq-sasiedzi": preview(
    [
      ["🏡", "#27B899"],
      ["🐕", "#F89D37"],
    ],
    8,
  ),
  "mq-wybory": preview(
    [
      ["🗳️", "#00718F"],
      ["🌾", "#4EB96F"],
      ["🚜", "#F89D37"],
    ],
    10,
  ),
};

export const loadStoryPreview = async (
  quiz: MyQuiz,
): Promise<MyQuizPreview | undefined> =>
  STORY_PREVIEWS[quiz.id.replace(/-v\d+$/, "")];

export const createStoryState = (
  overrides: Partial<MyQuizzesState> = {},
): MyQuizzesState => ({
  isLoading: false,
  quizzes: STORY_QUIZZES,
  account: "ready",
  retry: () => undefined,
  ...overrides,
});
