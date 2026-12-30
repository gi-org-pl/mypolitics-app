import { CATEGORY_COLORS } from "@/constants/results";
import type {
  CategoryArrow,
  CompassPlanePoint,
  ResolvedCategoryArrow,
  ResolvedNolanContributions,
} from "@/types/results";

import { getZoomWindow } from "./getZoomWindow";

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
    ...RESULT_ARROWS.map(({ to }) => to),
    RESULT_POSITION,
  ]),
  position: RESULT_POSITION,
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
});

export const AT_THE_TOP_RIGHT = atAnExtreme({ x: 1, y: 1 });
export const AT_THE_BOTTOM_LEFT = atAnExtreme({ x: -1, y: -1 });
