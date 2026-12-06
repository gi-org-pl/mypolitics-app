import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { roundToTenth } from "@/utils/number/roundToTenth";

import { toPath } from "@/utils/quiz-background/shapes/toPath";

// How far from its centre a bell counts, in spreads: beyond it the curve
// lies within about 1% of its height of the floor.
const BELL_REACH = 3;

// Waves: overlapping smooth bell curves spanning the whole width, in a few
// layers from the bottom up. A bell is as calm as the text nearest to its
// body.
export const drawWaves = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { width, height } = canvas;
  const shapes: QuizBackgroundShape[] = [];
  const count = Math.max(3, Math.round(width / (height * 0.8)) + 2);
  const floor = roundToTenth(height + 2);

  for (let layer = 0; layer < 3; layer += 1) {
    for (let index = 0; index < count; index += 1) {
      const centre = (index + 0.5 + (canvas.random() - 0.5) * 0.6) / count;
      const spread = 0.5 / count + (canvas.random() * 0.3) / count;
      const amplitude = height * (0.45 + layer * 0.18 + canvas.random() * 0.2);
      let data = `M0 ${floor}`;

      for (let step = 0; step <= 48; step += 1) {
        const share = step / 48;
        const rise =
          amplitude *
          Math.exp(-((share - centre) ** 2) / (2 * spread * spread));

        data += ` L${roundToTenth(share * width)} ${roundToTenth(height + 2 - rise)}`;
      }

      if ((index + layer) % 2 === 0) {
        shapes.push(
          toPath(`${data} L${roundToTenth(width)} ${floor} Z`, {
            fill: canvas.tint(
              canvas.colorAt(index + layer),
              0.2 + layer * 0.1,
              { x: centre * width, y: height + 2 - amplitude / 2 },
              Math.hypot(BELL_REACH * spread * width, amplitude / 2),
            ),
          }),
        );
      }
    }
  }

  return shapes;
};
