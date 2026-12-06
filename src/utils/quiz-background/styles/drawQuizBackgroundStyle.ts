import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
  QuizBackgroundStyle,
} from "@/types/quiz-background";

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
import { drawRibbons } from "./drawRibbons";
import { drawRipples } from "./drawRipples";
import { drawSpiral } from "./drawSpiral";
import { drawStones } from "./drawStones";
import { drawTrails } from "./drawTrails";
import { drawWaves } from "./drawWaves";

const DRAWERS: Record<
  QuizBackgroundStyle,
  (canvas: QuizBackgroundCanvas) => QuizBackgroundShape[]
> = {
  converge: drawConverge,
  branches: drawBranches,
  condense: drawCondense,
  ripples: drawRipples,
  constellation: drawConstellation,
  waves: drawWaves,
  checkgrid: drawCheckgrid,
  spiral: drawSpiral,
  cells: drawCells,
  orbits: drawOrbits,
  mosaic: drawMosaic,
  trails: drawTrails,
  overlaps: drawOverlaps,
  halftone: drawHalftone,
  stones: drawStones,
  ribbons: drawRibbons,
  answers: drawAnswers,
  meeting: drawMeeting,
  dotpile: drawDotpile,
  flowfield: drawFlowfield,
};

// The shapes of one style on a canvas.
export const drawQuizBackgroundStyle = (
  style: QuizBackgroundStyle,
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => DRAWERS[style](canvas);
