import { describe, expect, it } from "vitest";
import { HOME_QUIZZES } from "@/constants/home";
import {
  QUIZ_BACKGROUND_DARK_BASE,
  QUIZ_BACKGROUND_LIMITS,
  QUIZ_BACKGROUND_MIN_TEXT_CONTRAST,
  QUIZ_BACKGROUND_STYLES,
  QUIZ_BACKGROUND_TEXT_COLORS,
} from "@/constants/quiz-background";
import type {
  QuizBackgroundMode,
  QuizBackgroundRect,
  QuizBackgroundStyle,
} from "@/types/quiz-background";
import { getContrastRatio } from "@/utils/color/getContrastRatio";
import { isShapeOverRect } from "@/utils/vitest/quiz-background/isShapeOverRect";

import { getQuizBackground } from "./getQuizBackground";
import { getQuizBackgroundStyle } from "./getQuizBackgroundStyle";

const COLORS = ["#945BA4", "#4EB96F", "#0092B8", "#F89D37"];

// The two frames of the acceptance criteria, with the box of a band's text
// and its 16 px margin where the landing puts it: left on desktop, across the
// band on a phone.
const FRAMES: {
  name: string;
  width: number;
  height: number;
  safe: QuizBackgroundRect;
}[] = [
  {
    name: "desktop 1440 x 520",
    width: 1440,
    height: 520,
    safe: { x: 104, y: 150, width: 672, height: 220 },
  },
  {
    name: "phone 375 x 380",
    width: 375,
    height: 380,
    safe: { x: 0, y: 70, width: 375, height: 240 },
  },
];

const MODES: QuizBackgroundMode[] = ["dark", "light"];

// Three slugs for every style, found by trying slugs in order.
const SLUGS_OF_STYLE = new Map<QuizBackgroundStyle, string[]>();

for (let index = 0; index < 4000; index += 1) {
  const slug = `quiz-${index}`;
  const style = getQuizBackgroundStyle(slug);
  const slugs = SLUGS_OF_STYLE.get(style) ?? [];

  if (slugs.length < 3) SLUGS_OF_STYLE.set(style, [...slugs, slug]);
}

describe("getQuizBackground()", () => {
  describe("given the same input twice", () => {
    it("returns the same picture", () => {
      const input = {
        slug: "mypolitics",
        colors: COLORS,
        width: 1440,
        height: 520,
        mode: "dark" as const,
      };

      expect(getQuizBackground(input)).toEqual(getQuizBackground(input));
    });
  });

  describe("given another size", () => {
    it("keeps the style and the base and draws for that size", () => {
      const desktop = getQuizBackground({
        slug: "mypolitics",
        colors: COLORS,
        width: 1440,
        height: 520,
        mode: "dark",
      });
      const phone = getQuizBackground({
        slug: "mypolitics",
        colors: COLORS,
        width: 375,
        height: 380,
        mode: "dark",
      });

      expect(phone.style).toBe(desktop.style);
      expect(phone.base).toBe(desktop.base);
      expect(phone).toMatchObject({ width: 375, height: 380 });
      expect(phone.shapes).not.toEqual(desktop.shapes);
    });
  });

  describe("given a quiz without colours of its own", () => {
    it("keeps the plain dark teal as the dark base, and draws in the brand's family", () => {
      const picture = getQuizBackground({
        slug: "filozoficzny",
        colors: [],
        width: 375,
        height: 380,
        mode: "dark",
      });

      expect(picture.base).toBe(QUIZ_BACKGROUND_DARK_BASE);
      expect(picture.shapes.length).toBeGreaterThan(0);
    });
  });

  describe("given slugs", () => {
    it("reaches each of the twenty styles with some slug", () => {
      expect([...SLUGS_OF_STYLE.keys()].sort()).toEqual(
        [...QUIZ_BACKGROUND_STYLES].sort(),
      );
    });
  });

  describe("given the quizzes of the home page", () => {
    it("keeps white text at 4.5:1 on the base of each of them", () => {
      for (const quiz of [{ id: "mypolitics" }, ...HOME_QUIZZES]) {
        for (const colors of [[], COLORS, ["#FFEB3B"], ["#8BC34A"]]) {
          const { base } = getQuizBackground({
            slug: quiz.id,
            colors,
            width: 375,
            height: 380,
            mode: "dark",
          });

          expect(getContrastRatio(base, "#ffffff")).toBeGreaterThanOrEqual(
            QUIZ_BACKGROUND_MIN_TEXT_CONTRAST,
          );
        }
      }
    });
  });

  describe.each(MODES)("in the %s mode", (mode) => {
    const text = QUIZ_BACKGROUND_TEXT_COLORS[mode];
    const limits = QUIZ_BACKGROUND_LIMITS[mode];

    describe.each(FRAMES)("on a $name band", ({ width, height, safe }) => {
      it.each([...QUIZ_BACKGROUND_STYLES])(
        "keeps the %s style calm and the text readable, for three quizzes",
        (style) => {
          const pictures = (SLUGS_OF_STYLE.get(style) ?? []).map((slug) =>
            getQuizBackground({
              slug,
              colors: COLORS,
              width,
              height,
              safe,
              mode,
            }),
          );

          expect(pictures).toHaveLength(3);

          for (const picture of pictures) {
            expect(picture.style).toBe(style);
            expect(getContrastRatio(picture.base, text)).toBeGreaterThanOrEqual(
              QUIZ_BACKGROUND_MIN_TEXT_CONTRAST,
            );
          }

          for (const shape of pictures.flatMap((picture) =>
            picture.shapes.map((item) => ({ ...item, base: picture.base })),
          )) {
            const calm = getContrastRatio(shape.color, shape.base) ?? 0;
            const limit = isShapeOverRect(shape, safe)
              ? limits.zone
              : limits.far;

            expect(
              calm,
              `${shape.element} ${JSON.stringify(shape.attributes).slice(0, 120)}`,
            ).toBeLessThanOrEqual(limit);
            expect(getContrastRatio(shape.color, text)).toBeGreaterThanOrEqual(
              QUIZ_BACKGROUND_MIN_TEXT_CONTRAST,
            );
          }
        },
      );
    });
  });

  describe("given an intensity", () => {
    const draw = (mode: QuizBackgroundMode, intensity?: number) =>
      getQuizBackground({
        slug: "mypolitics",
        colors: COLORS,
        mode,
        width: 1440,
        height: 400,
        intensity,
      });

    it.each(["dark", "light"] as const)(
      "keeps the full picture at 1 (%s)",
      (mode) => {
        expect(draw(mode, 1)).toEqual(draw(mode));
      },
    );

    it.each(["dark", "light"] as const)(
      "draws the same shapes on the same base, each closer to the base (%s)",
      (mode) => {
        const full = draw(mode);
        const faint = draw(mode, 0.4);
        const toRatio = (color: string, base: string) =>
          getContrastRatio(color, base) ?? 1;

        expect(faint.base).toBe(full.base);
        expect(faint.shapes.map(({ element }) => element)).toEqual(
          full.shapes.map(({ element }) => element),
        );
        faint.shapes.forEach((shape, index) => {
          expect(toRatio(shape.color, faint.base)).toBeLessThanOrEqual(
            toRatio(full.shapes[index].color, full.base) + 1e-9,
          );
        });
        expect(
          Math.max(
            ...faint.shapes.map(({ color }) => toRatio(color, faint.base)),
          ),
        ).toBeLessThan(
          Math.max(
            ...full.shapes.map(({ color }) => toRatio(color, full.base)),
          ),
        );
      },
    );
  });
});
