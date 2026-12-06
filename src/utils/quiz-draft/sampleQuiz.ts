import type {
  AnswerDraft,
  OrientationDraft,
  QuestionDraft,
  QuizDraft,
} from "@/types/quiz-draft";

// The sample quiz of the editor design (V8): "Jakie miasto chcesz?", with
// 20 orientations in four kinds, 3 axes, 3 categories, 6 questions and the
// result modules. Like the design, it has three things left to do: a
// question none of whose answers is matched, a question with no text, and an
// axis set with no axes. Ids are fixed, so tests and stories can name them.

const id = (group: number, index: number): string =>
  `00000000-0000-4000-8000-${group.toString(16).padStart(4, "0")}${index
    .toString(16)
    .padStart(8, "0")}`;

const pl = (key: string, value: string) => ({ key, lang: "pl", value });

// The sample's title, in its only language (Polish).
export const SAMPLE_QUIZ_TITLE = "Jakie miasto chcesz?";

const ORIENTATIONS: [kind: string, name: string, color: string][] = [
  ["organisation", "Komitet Zielone Miasto", "#3E9B5B"],
  ["organisation", "Komitet Rozsądny Budżet", "#B5523B"],
  ["organisation", "Lista Mieszkańców", "#3F78C1"],
  ["organisation", "Ruch Nowe Osiedla", "#C9A227"],
  ["idea", "Zieleń w mieście", "#3E9B5B"],
  ["idea", "Wolny rynek", "#2F6E9E"],
  ["idea", "Samorządność", "#F0A030"],
  ["idea", "Porządek publiczny", "#55606E"],
  ["idea", "Równość szans", "#D64550"],
  ["identity", "Rowerzysta", "#2E9E8F"],
  ["identity", "Kierowca", "#5A5F6A"],
  ["identity", "Rodzic", "#E26A4A"],
  ["identity", "Senior", "#8A93A6"],
  ["identity", "Turysta", "#8C5A3C"],
  ["pole", "Miasto pieszych", "#3E9B5B"],
  ["pole", "Miasto kierowców", "#5C6BC0"],
  ["pole", "Śmiałe inwestycje", "#D9762B"],
  ["pole", "Ostrożny budżet", "#7A5C2E"],
  ["pole", "Silny prezydent", "#8E4FA8"],
  ["pole", "Głos mieszkańców", "#2A9CB8"],
];

export const SAMPLE_ORIENTATION_IDS = ORIENTATIONS.map((_, index) =>
  id(1, index),
);
const orientation = (name: string): string =>
  SAMPLE_ORIENTATION_IDS[ORIENTATIONS.findIndex(([, each]) => each === name)];

export const SAMPLE_CATEGORY_IDS = [id(2, 0), id(2, 1), id(2, 2)];
export const SAMPLE_AXIS_IDS = [id(3, 0), id(3, 1), id(3, 2)];
export const SAMPLE_QUESTION_IDS = [0, 1, 2, 3, 4, 5].map((index) =>
  id(4, index),
);
export const SAMPLE_MODULE_IDS = [0, 1, 2, 3, 4, 5, 6, 7].map((index) =>
  id(6, index),
);

const SCALE = [
  ["agree_strongly", "Zdecydowanie się zgadzam", 2],
  ["agree", "Zgadzam się", 1],
  ["disagree", "Nie zgadzam się", 1],
  ["disagree_strongly", "Zdecydowanie się nie zgadzam", 2],
] as const;

// A scale question: the four steps, each feeding the orientations named for it.
const question = (
  index: number,
  category: number,
  text: string,
  matches: [string[], string[], string[], string[]],
): QuestionDraft => ({
  id: SAMPLE_QUESTION_IDS[index],
  kind: "single",
  position: index,
  categoryId: SAMPLE_CATEGORY_IDS[category],
  config: [],
  copies: text ? [pl("text", text)] : [],
  answers: SCALE.map(
    ([step, label, weight], answer): AnswerDraft => ({
      id: id(5, index * 16 + answer),
      position: answer,
      effects: matches[answer].map((name) => ({
        orientationId: orientation(name),
        weight,
      })),
      config: [
        { key: "step", value: step },
        { key: "weight", value: weight },
      ],
      copies: [pl("text", label)],
    }),
  ),
});

export const createSampleQuiz = (): QuizDraft => ({
  schemaVersion: 1,
  id: id(0, 1),
  revision: 0,
  status: "draft",
  languages: { default: "pl", supported: ["pl"] },
  config: [],
  copies: [
    pl("title", SAMPLE_QUIZ_TITLE),
    pl(
      "description",
      "**Sześć pytań o transport, budżet i władzę**\nSprawdź, które komitety najlepiej pasują do Twoich poglądów przed wyborami.\n\n- 3 kategorie\n- wynik na kompasie i w rankingu komitetów",
    ),
  ],
  assets: [],
  orientations: ORIENTATIONS.map(
    ([kind, name, color], index): OrientationDraft => ({
      id: SAMPLE_ORIENTATION_IDS[index],
      kind,
      position: index,
      linkedOrientationIds: [],
      config: [
        { key: "color", value: color },
        { key: "avatar.style", value: "05" },
      ],
      copies: [pl("name", name)],
    }),
  ),
  categories: [
    ["Transport", 1, false],
    ["Finanse", 2 / 3, false],
    ["Samorząd", 0.25, true],
  ].map(([name, importance, hidden], index) => ({
    id: SAMPLE_CATEGORY_IDS[index],
    position: index,
    config: [
      { key: "importance", value: importance as number },
      { key: "hidden", value: hidden as boolean },
    ],
    copies: [pl("name", name as string)],
  })),
  questions: [
    question(
      0,
      0,
      "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
      [
        ["Miasto pieszych", "Rowerzysta", "Komitet Zielone Miasto"],
        ["Miasto pieszych"],
        ["Miasto kierowców"],
        ["Miasto kierowców", "Kierowca"],
      ],
    ),
    question(
      1,
      0,
      "Miasto powinno budować nowe parkingi zamiast ścieżek rowerowych.",
      [[], [], [], []],
    ),
    question(
      2,
      1,
      "Miasto może zaciągnąć kredyt na budowę nowej linii tramwajowej.",
      [
        ["Śmiałe inwestycje", "Komitet Zielone Miasto"],
        ["Śmiałe inwestycje"],
        [],
        ["Ostrożny budżet"],
      ],
    ),
    question(
      3,
      1,
      "Podatek od nieruchomości nie powinien rosnąć przez całą kadencję.",
      [
        ["Ostrożny budżet", "Komitet Rozsądny Budżet", "Wolny rynek"],
        ["Ostrożny budżet"],
        ["Śmiałe inwestycje"],
        ["Śmiałe inwestycje", "Równość szans"],
      ],
    ),
    question(
      4,
      2,
      "Połowę inwestycji powinni wybierać mieszkańcy w budżecie obywatelskim.",
      [
        ["Głos mieszkańców", "Lista Mieszkańców", "Samorządność"],
        ["Głos mieszkańców"],
        ["Silny prezydent"],
        ["Silny prezydent", "Porządek publiczny"],
      ],
    ),
    question(5, 2, "", [["Głos mieszkańców"], [], [], ["Silny prezydent"]]),
  ],
  axes: [
    [
      "Transport",
      "compass_y",
      0,
      ["Miasto pieszych", "Rowerzysta"],
      ["Miasto kierowców", "Kierowca"],
    ],
    ["Budżet", "compass_x", 1, ["Śmiałe inwestycje"], ["Ostrożny budżet"]],
    ["Kto decyduje?", "regular", 2, ["Silny prezydent"], ["Głos mieszkańców"]],
  ].map(([name, kind, category, start, end], index) => ({
    id: SAMPLE_AXIS_IDS[index],
    kind: kind as string,
    position: index,
    categoryId: SAMPLE_CATEGORY_IDS[category as number],
    sides: {
      start: (start as string[]).map(orientation),
      end: (end as string[]).map(orientation),
    },
    config: [],
    copies: [pl("name", name as string)],
  })),
  resultModules: [
    ["header", "start", SAMPLE_ORIENTATION_IDS.slice(0, 4), []],
    ["horizontal_bar", "start", SAMPLE_ORIENTATION_IDS.slice(0, 4), []],
    ["single_axis", "end", [orientation("Samorządność")], []],
    ["double_axis", "end", [], [SAMPLE_AXIS_IDS[2]]],
    ["multi_axis", "start", [], []],
    ["nolan_chart", "start", [], [SAMPLE_AXIS_IDS[1], SAMPLE_AXIS_IDS[0]]],
    ["archetype", "end", SAMPLE_ORIENTATION_IDS.slice(9, 14), []],
    ["traits", "end", SAMPLE_ORIENTATION_IDS.slice(4, 9), []],
  ].map(([type, column, orientationIds, axisIds], index) => ({
    id: SAMPLE_MODULE_IDS[index],
    type: type as string,
    position: index,
    column: column as "start" | "end",
    orientationIds: orientationIds as string[],
    axisIds: axisIds as string[],
    values: [],
  })),
});

// The sample quiz with its three gaps filled: ready to send.
export const createReadySampleQuiz = (): QuizDraft => {
  const draft = createSampleQuiz();

  draft.questions[1].answers[0].effects = [
    { orientationId: orientation("Miasto kierowców"), weight: 2 },
  ];
  draft.questions[5].copies = [
    pl("text", "Prezydent miasta powinien mieć prawo weta wobec rady."),
  ];
  draft.resultModules[4].axisIds = [SAMPLE_AXIS_IDS[0], SAMPLE_AXIS_IDS[1]];

  return draft;
};

// A quiz just started with "Samodzielnie": a title, nothing else.
export const createEmptyQuiz = (): QuizDraft => ({
  schemaVersion: 1,
  id: id(0, 2),
  revision: 0,
  status: "draft",
  languages: { default: "pl", supported: ["pl"] },
  config: [],
  copies: [pl("title", "Nowy quiz")],
  assets: [],
  orientations: [],
  categories: [],
  questions: [],
  axes: [],
  resultModules: [],
});
