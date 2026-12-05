import { describe, expect, it } from "vitest";

import { QUIZ_BACKGROUND_STYLES } from "@/constants/quiz-background";
import { createTestCanvas } from "@/utils/vitest/quiz-background/createTestCanvas";

import { drawAnswers } from "./drawAnswers";
import { drawBranches } from "./drawBranches";
import { drawCells } from "./drawCells";
import { drawCheckgrid } from "./drawCheckgrid";
import { drawCondense } from "./drawCondense";
import { drawConstellation } from "./drawConstellation";
import { drawConverge } from "./drawConverge";
import { drawDotpile } from "./drawDotpile";
import { drawFlowfield } from "./drawFlowfield";
import { drawHalftone } from "./drawHalftone";
import { drawMeeting } from "./drawMeeting";
import { drawMosaic } from "./drawMosaic";
import { drawOrbits } from "./drawOrbits";
import { drawOverlaps } from "./drawOverlaps";
import { drawQuizBackgroundStyle } from "./drawQuizBackgroundStyle";
import { drawRibbons } from "./drawRibbons";
import { drawRipples } from "./drawRipples";
import { drawSpiral } from "./drawSpiral";
import { drawStones } from "./drawStones";
import { drawTrails } from "./drawTrails";
import { drawWaves } from "./drawWaves";

describe("drawQuizBackgroundStyle()", () => {
  describe.each([
    ["converge", drawConverge],
    ["branches", drawBranches],
    ["condense", drawCondense],
    ["ripples", drawRipples],
    ["constellation", drawConstellation],
    ["waves", drawWaves],
    ["checkgrid", drawCheckgrid],
    ["spiral", drawSpiral],
    ["cells", drawCells],
    ["orbits", drawOrbits],
    ["mosaic", drawMosaic],
    ["trails", drawTrails],
    ["overlaps", drawOverlaps],
    ["halftone", drawHalftone],
    ["stones", drawStones],
    ["ribbons", drawRibbons],
    ["answers", drawAnswers],
    ["meeting", drawMeeting],
    ["dotpile", drawDotpile],
    ["flowfield", drawFlowfield],
  ] as const)("given the %s style", (style, draw) => {
    it("draws what its own drawer draws on the same canvas", () => {
      expect(
        drawQuizBackgroundStyle(style, createTestCanvas({ seed: 7 })),
      ).toEqual(draw(createTestCanvas({ seed: 7 })));
    });
  });

  describe("given every style", () => {
    it("has a drawer for each, and no two styles draw the same picture", () => {
      const pictures = QUIZ_BACKGROUND_STYLES.map((style) =>
        JSON.stringify(drawQuizBackgroundStyle(style, createTestCanvas())),
      );

      expect(new Set(pictures).size).toBe(QUIZ_BACKGROUND_STYLES.length);
    });
  });
});
