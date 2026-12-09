import type { AiReplyContext } from "@/types/ai-authoring";

// Ids in the shape of the draft's, numbered in the order they are made, so a
// test can name the one it expects.
export const createTestIds = () => {
  let next = 0;

  return () => {
    next += 1;

    return `00000000-0000-4000-8000-${next.toString(16).padStart(12, "0")}`;
  };
};

export const testId = (index: number) =>
  `00000000-0000-4000-8000-${index.toString(16).padStart(12, "0")}`;

// A context with the given ids already collected.
export const createTestContext = (
  ids: Partial<
    Record<keyof AiReplyContext["ids"], Record<string, string>>
  > = {},
): AiReplyContext => ({
  ids: {
    orientations: new Map(Object.entries(ids.orientations ?? {})),
    categories: new Map(Object.entries(ids.categories ?? {})),
    axes: new Map(Object.entries(ids.axes ?? {})),
  },
  lang: "pl",
  problems: [],
  skipped: { count: 0 },
  createId: createTestIds(),
});

// The shape of a reply's quiz as the fixtures write it: loose enough for a
// test to break any part of it.
interface PairFixture {
  key: string;
  lang?: string;
  value: string | number | boolean;
}

interface AnswerFixture {
  copies?: PairFixture[];
  config?: PairFixture[];
  effects?: ({ orientationId: string; weight?: number } | string)[];
}

interface DocumentFixture {
  schemaVersion?: number;
  copies: PairFixture[];
  orientations: {
    id: string;
    kind: string;
    copies: PairFixture[];
    config: PairFixture[];
  }[];
  categories: { id: string; copies: PairFixture[]; config: PairFixture[] }[];
  questions: {
    kind?: string;
    categoryId?: string | null;
    copies: PairFixture[];
    answers: AnswerFixture[];
  }[];
  axes: {
    id: string;
    kind: string;
    sides: { start: string[]; end: string[] };
    copies: PairFixture[];
  }[];
  resultModules: {
    type: string;
    column?: string;
    orientationIds?: string[];
    axisIds?: string[];
  }[];
}

const scale = (agree: string, disagree: string): AnswerFixture[] => [
  {
    copies: [{ key: "text", value: "Zdecydowanie się zgadzam" }],
    config: [{ key: "step", value: "agree_strongly" }],
    effects: [{ orientationId: agree, weight: 2 }],
  },
  {
    copies: [{ key: "text", value: "Zgadzam się" }],
    config: [{ key: "step", value: "agree" }],
    effects: [{ orientationId: agree }],
  },
  {
    copies: [{ key: "text", value: "Nie zgadzam się" }],
    config: [{ key: "step", value: "disagree" }],
    effects: [disagree],
  },
  {
    copies: [{ key: "text", value: "Zdecydowanie się nie zgadzam" }],
    config: [{ key: "step", value: "disagree_strongly" }],
    effects: [{ orientationId: disagree, weight: 2 }],
  },
];

// A quiz as an assistant writes it: readable ids, no positions, no
// bookkeeping fields, one copy without a language, one effect as a bare id.
export const createAiDocument = (): DocumentFixture => ({
  schemaVersion: 1,
  copies: [
    { key: "title", value: "Jakie miasto chcesz?" },
    { key: "description", lang: "pl", value: "Trzy pytania o transport." },
  ],
  orientations: [
    {
      id: "piesi",
      kind: "pole",
      copies: [{ key: "name", value: "Miasto pieszych" }],
      config: [{ key: "color", value: "#3E9B5B" }],
    },
    {
      id: "kierowcy",
      kind: "pole",
      copies: [{ key: "name", value: "Miasto kierowców" }],
      config: [{ key: "avatar.emoji", value: "🚗" }],
    },
  ],
  categories: [
    {
      id: "transport",
      copies: [{ key: "name", value: "Transport" }],
      config: [{ key: "importance", value: 2 }],
    },
  ],
  questions: [
    {
      kind: "single",
      categoryId: "transport",
      copies: [
        { key: "text", value: "Centrum powinno być zamknięte dla aut." },
      ],
      answers: scale("piesi", "kierowcy"),
    },
    {
      categoryId: null,
      copies: [{ key: "text", value: "Miasto powinno budować parkingi." }],
      answers: scale("kierowcy", "piesi"),
    },
    {
      copies: [{ key: "text", value: "Jak dojeżdżasz do centrum?" }],
      answers: [
        {
          copies: [{ key: "text", value: "Pieszo" }],
          effects: [{ orientationId: "piesi" }],
        },
        {
          copies: [{ key: "text", value: "Samochodem" }],
          effects: [{ orientationId: "kierowcy" }],
        },
      ],
    },
  ],
  axes: [
    {
      id: "os",
      kind: "regular",
      sides: { start: ["piesi"], end: ["kierowcy"] },
      copies: [{ key: "name", value: "Transport" }],
    },
  ],
  resultModules: [
    { type: "header", orientationIds: ["piesi", "kierowcy"] },
    { type: "double_axis", column: "end", axisIds: ["os"] },
  ],
});

// The document as a reply carries it: words, the code block, more words.
export const toReplyText = (document: unknown) =>
  `Oto Twój quiz:\n\n\`\`\`json\n${JSON.stringify(document, null, 2)}\n\`\`\`\n\nWklej go w edytorze.`;
