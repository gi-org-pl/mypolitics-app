import { LIVE_SURVEY_ID } from "./mockNewVersionApi";

// Drafts the editor's scenarios start from, in the shape the browser's draft
// store keeps (schema version 1).

export const DRAFT_ID = "00000000-0000-4000-8000-00000000e001";
export const READY_DRAFT_ID = "00000000-0000-4000-8000-00000000e002";
export const DRAFT_TITLE = "Jakie miasto chcesz?";

const ORIENTATION_A = "00000000-0000-4000-8000-00000000e0a1";
const ORIENTATION_B = "00000000-0000-4000-8000-00000000e0b1";

const copy = (key: string, value: string) => ({ key, lang: "pl", value });

const QUESTION_TEXTS = [
  "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
  "Miasto powinno budować nowe parkingi.",
  "Połowę inwestycji powinni wybierać mieszkańcy.",
];

const createQuestion = (text: string, index: number) => ({
  id: `00000000-0000-4000-8000-00000000e1${index}0`,
  kind: "single",
  position: index,
  categoryId: null,
  config: [],
  copies: text ? [copy("text", text)] : [],
  answers: [
    {
      id: `00000000-0000-4000-8000-00000000e1${index}1`,
      position: 0,
      effects: [{ orientationId: ORIENTATION_A, weight: 1 }],
      config: [],
      copies: [copy("text", "Zgadzam się")],
    },
    {
      id: `00000000-0000-4000-8000-00000000e1${index}2`,
      position: 1,
      effects: [{ orientationId: ORIENTATION_B, weight: 1 }],
      config: [],
      copies: [copy("text", "Nie zgadzam się")],
    },
  ],
});

const createDraft = (id: string, questionTexts: string[]) => ({
  schemaVersion: 1,
  id,
  revision: 0,
  status: "draft",
  languages: { default: "pl", supported: ["pl"] },
  config: [],
  copies: [copy("title", DRAFT_TITLE)],
  assets: [],
  orientations: [
    {
      id: ORIENTATION_A,
      kind: "idea",
      position: 0,
      linkedOrientationIds: [],
      config: [],
      copies: [copy("name", "Miasto pieszych")],
    },
    {
      id: ORIENTATION_B,
      kind: "idea",
      position: 1,
      linkedOrientationIds: [],
      config: [],
      copies: [copy("name", "Miasto kierowców")],
    },
  ],
  categories: [],
  questions: questionTexts.map(createQuestion),
  axes: [
    {
      id: "00000000-0000-4000-8000-00000000e0f1",
      kind: "regular",
      position: 0,
      categoryId: null,
      sides: { start: [ORIENTATION_A], end: [ORIENTATION_B] },
      config: [],
      copies: [copy("name", "Transport")],
    },
  ],
  resultModules: [
    {
      id: "00000000-0000-4000-8000-00000000e201",
      type: "header",
      position: 0,
      column: "start",
      orientationIds: [ORIENTATION_A, ORIENTATION_B],
      axisIds: [],
      values: [],
    },
  ],
});

// The second question has no text: the list of what is left names it.
export const draftWithItems = createDraft(DRAFT_ID, [
  QUESTION_TEXTS[0] as string,
  "",
  QUESTION_TEXTS[2] as string,
]);

// A title close to its limit, and a question and an axis with one long word:
// for how the editor fits them.
const LONG_WORD = "Transport".repeat(8);

const baseOfLongTexts = createDraft(DRAFT_ID, [`Zobacz ${LONG_WORD}`]);

export const draftWithLongTexts = {
  ...baseOfLongTexts,
  copies: [
    copy(
      "title",
      "Czy Twoje poglądy na politykę miejską są bliższe pieszym czy kierowcom, a może rowerzystom i pasażerom komunikacji?",
    ),
  ],
  axes: baseOfLongTexts.axes.map((axis) => ({
    ...axis,
    copies: [copy("name", LONG_WORD)],
  })),
};

// Nothing blocks sending.
export const readyDraft = createDraft(READY_DRAFT_ID, QUESTION_TEXTS);

// The ready draft as if the admin had opened the published quiz in the
// editor and changed it: it remembers the quiz it was read from.
export const fromPublishedQuiz = {
  ...readyDraft,
  source: {
    kind: "api",
    ref: LIVE_SURVEY_ID,
    importedAt: "2026-12-13T10:00:00.000Z",
  },
};
