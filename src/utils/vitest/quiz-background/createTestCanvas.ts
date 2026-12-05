import type {
  QuizBackgroundMode,
  QuizBackgroundRect,
} from "@/types/quiz-background";
import { createMulberry32 } from "@/utils/number/createMulberry32";
import { createQuizBackgroundCanvas } from "@/utils/quiz-background/canvas/createQuizBackgroundCanvas";

// A canvas for the tests of the background styles: a desktop band of the
// dark mode with two accents and a fixed seed, unless told otherwise.
export const createTestCanvas = ({
  width = 1440,
  height = 520,
  mode = "dark",
  safe,
  palette = ["#E54C3C", "#4EB96F"],
  seed = 1,
}: {
  width?: number;
  height?: number;
  mode?: QuizBackgroundMode;
  safe?: QuizBackgroundRect;
  palette?: string[];
  seed?: number;
} = {}) =>
  createQuizBackgroundCanvas({
    width,
    height,
    base: mode === "dark" ? "#003642" : "#F3F6F7",
    palette,
    safe,
    mode,
    random: createMulberry32(seed),
  });
