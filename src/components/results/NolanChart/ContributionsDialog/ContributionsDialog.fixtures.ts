import { CATEGORY_COLORS } from "@/constants/results";
import type {
  CategoryArrow,
  CompassPlanePoint,
  ResolvedCategoryArrow,
  ResolvedNolanContributions,
} from "@/types/results";
import { getZoomWindow } from "@/utils/compass/contributions/getZoomWindow";

// How the answers of a real result of the identity quiz built its position
// near the centre: the worldview questions moved it clearly down and a
// little right, the economy questions clearly left; two categories hardly
// moved it and one has no compass question. Numbers rounded to 4 places.

const arrow = (
  categoryName: string,
  color: string,
  values: Omit<CategoryArrow, "categoryId">,
): ResolvedCategoryArrow => ({
  categoryId: categoryName,
  categoryName,
  color,
  ...values,
});

export const RESULT_ARROWS: ResolvedCategoryArrow[] = [
  arrow("Światopogląd", CATEGORY_COLORS[0], {
    kind: "arrow",
    number: 1,
    from: { x: 0, y: 0 },
    to: { x: 0.0294, y: -0.1471 },
    firstQuestionNumber: 1,
    lastQuestionNumber: 43,
    horizontal: { size: "slightly", towards: "end" },
    vertical: { size: "clearly", towards: "start" },
  }),
  arrow("Ustrój", CATEGORY_COLORS[1], {
    kind: "minor",
    number: null,
    from: { x: 0.0294, y: -0.1471 },
    to: { x: 0.0294, y: -0.1404 },
    firstQuestionNumber: 44,
    lastQuestionNumber: 63,
    horizontal: null,
    vertical: null,
  }),
  arrow("Gospodarka", CATEGORY_COLORS[2], {
    kind: "arrow",
    number: 2,
    from: { x: 0.0294, y: -0.1404 },
    to: { x: -0.1084, y: -0.168 },
    firstQuestionNumber: 64,
    lastQuestionNumber: 81,
    horizontal: { size: "clearly", towards: "start" },
    vertical: { size: "slightly", towards: "start" },
  }),
  arrow("Polityka zagraniczna", CATEGORY_COLORS[3], {
    kind: "minor",
    number: null,
    from: { x: -0.1084, y: -0.168 },
    to: { x: -0.1084, y: -0.1773 },
    firstQuestionNumber: 82,
    lastQuestionNumber: 92,
    horizontal: null,
    vertical: null,
  }),
  arrow("Ekologia", CATEGORY_COLORS[4], {
    kind: "none",
    number: null,
    from: { x: -0.1084, y: -0.1773 },
    to: { x: -0.1084, y: -0.1773 },
    firstQuestionNumber: 93,
    lastQuestionNumber: 102,
    horizontal: null,
    vertical: null,
  }),
];

export const RESULT_POSITION = { x: -0.1084, y: -0.1773 };

export const RESULT_CONTRIBUTIONS: ResolvedNolanContributions = {
  arrows: RESULT_ARROWS,
  window: getZoomWindow([
    { x: 0, y: 0 },
    RESULT_POSITION,
    ...RESULT_ARROWS.filter(({ kind }) => kind === "arrow").flatMap(
      ({ from, to }) => [from, to],
    ),
  ]),
  position: RESULT_POSITION,
  horizontal: {
    answers: [
      {
        questionNumber: 79,
        thesis:
          "Państwo powinno zapewnić każdemu wszystko, co jest potrzebne do godnego życia.",
        answer: "Zdecydowanie za",
        move: -0.0896,
      },
      {
        questionNumber: 75,
        thesis: "Polska powinna finansować publiczną ochronę zdrowia.",
        answer: "Częściowo przeciw",
        move: 0.0882,
      },
      {
        questionNumber: 67,
        thesis:
          "Ulgi podatkowe są lepszym rozwiązaniem niż wspieranie zasiłkami socjalnymi.",
        answer: "Zdecydowanie przeciw",
        move: -0.0597,
      },
    ],
    tiedCount: 0,
  },
  vertical: {
    answers: [
      {
        questionNumber: 18,
        thesis: "Związki zawodowe powinny zostać zlikwidowane.",
        answer: "Zdecydowanie za",
        move: 0.0297,
      },
      {
        questionNumber: 19,
        thesis:
          "Ludzie pełniący ważne funkcje społeczne (np. lekarze, prawnicy) zasługują na lepsze traktowanie lub przywileje.",
        answer: "Zdecydowanie za",
        move: 0.0297,
      },
      {
        questionNumber: 26,
        thesis: "Polska jest miejscem tylko dla polskiej kultury.",
        answer: "Zdecydowanie za",
        move: 0.0297,
      },
    ],
    tiedCount: 1,
  },
};

// A result whose compass questions were all skipped: nothing moved.
export const NOTHING_MOVED: ResolvedNolanContributions = {
  arrows: RESULT_ARROWS.map((item) => ({
    ...item,
    kind: item.kind === "none" ? "none" : "minor",
    number: null,
    from: { x: 0, y: 0 },
    to: { x: 0, y: 0 },
    horizontal: null,
    vertical: null,
  })),
  window: getZoomWindow([{ x: 0, y: 0 }]),
  position: { x: 0, y: 0 },
  horizontal: { answers: [], tiedCount: 0 },
  vertical: { answers: [], tiedCount: 0 },
};

// A result at an extreme of the map, reached by one category's arrow from
// the centre: the zoom window, kept on the map, ends at the dot.
const atAnExtreme = (
  position: CompassPlanePoint,
): ResolvedNolanContributions => ({
  arrows: [
    arrow("Gospodarka", CATEGORY_COLORS[0], {
      kind: "arrow",
      number: 1,
      from: { x: 0, y: 0 },
      to: position,
      firstQuestionNumber: 1,
      lastQuestionNumber: 20,
      horizontal: {
        size: "clearly",
        towards: position.x < 0 ? "start" : "end",
      },
      vertical: { size: "clearly", towards: position.y < 0 ? "start" : "end" },
    }),
  ],
  window: getZoomWindow([{ x: 0, y: 0 }, position]),
  position,
  horizontal: { answers: [], tiedCount: 0 },
  vertical: { answers: [], tiedCount: 0 },
});

export const AT_THE_TOP_RIGHT = atAnExtreme({ x: 1, y: 1 });
export const AT_THE_BOTTOM_LEFT = atAnExtreme({ x: -1, y: -1 });

// The uncertainty region of that result: a smooth ring of 12 points around
// the position, wider across than up and down, as a spread result gives.
export const RESULT_REGION: CompassPlanePoint[] = Array.from(
  { length: 12 },
  (_, index) => {
    const angle = (index / 12) * 2 * Math.PI;

    return {
      x: Number((RESULT_POSITION.x + 0.24 * Math.cos(angle)).toFixed(4)),
      y: Number((RESULT_POSITION.y + 0.17 * Math.sin(angle)).toFixed(4)),
    };
  },
);

// The result with its region: the zoom window holds the region too.
export const RESULT_WITH_REGION: ResolvedNolanContributions = {
  ...RESULT_CONTRIBUTIONS,
  window: getZoomWindow([
    { x: 0, y: 0 },
    RESULT_POSITION,
    ...RESULT_ARROWS.filter(({ kind }) => kind === "arrow").flatMap(
      ({ from, to }) => [from, to],
    ),
    ...RESULT_REGION,
  ]),
};
