import type {
  QuizBackground,
  QuizBackgroundInput,
} from "@/types/quiz-background";
import { createMulberry32 } from "@/utils/number/createMulberry32";
import { createQuizBackgroundCanvas } from "@/utils/quiz-background/canvas/createQuizBackgroundCanvas";
import { drawQuizBackgroundStyle } from "@/utils/quiz-background/styles/drawQuizBackgroundStyle";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";
import { getQuizBackgroundBase } from "./getQuizBackgroundBase";
import { getQuizBackgroundStyle } from "./getQuizBackgroundStyle";
import { getQuizColors } from "./getQuizColors";
import { getQuizPalette } from "./getQuizPalette";
import { getQuizSeed } from "./getQuizSeed";

// The background of a band of a quiz's landing page: big, rounded, flat
// shapes in the quiz's colours over the whole band, calm where the text
// stands; a page that needs the picture fainter scales every colour's share
// by an intensity, so the same shapes stand calmer on the same base. Pure and
// deterministic - the quiz's seed picks the style and, with the
// style and the size, seeds every random choice - so the server, the
// prerender and the browser draw the same picture.
export const getQuizBackground = ({
  slug,
  colors,
  width,
  height,
  safe,
  mode,
  intensity = 1,
}: QuizBackgroundInput): QuizBackground => {
  const style = getQuizBackgroundStyle(slug);
  const palette = getQuizPalette(slug, colors);
  // The base is tinted by the quiz's own first colour only: a quiz without
  // colours keeps the plain dark teal, whatever its fallback palette.
  const base = getQuizBackgroundBase(getQuizColors(colors), mode);
  const random = createMulberry32(
    getFnv1aHash(`${getQuizSeed(slug)}:${style}:${width}x${height}`),
  );
  const canvas = createQuizBackgroundCanvas({
    width,
    height,
    base,
    palette,
    safe,
    mode,
    intensity,
    random,
  });

  return {
    style,
    base,
    width,
    height,
    shapes: drawQuizBackgroundStyle(style, canvas),
  };
};
