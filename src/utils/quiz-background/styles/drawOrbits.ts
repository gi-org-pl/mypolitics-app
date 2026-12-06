import type {
  QuizBackgroundCanvas,
  QuizBackgroundShape,
} from "@/types/quiz-background";

import { toCircle } from "@/utils/quiz-background/shapes/toCircle";
import { toEllipse } from "@/utils/quiz-background/shapes/toEllipse";

// The tilt of the rings, in degrees.
const ORBIT_ROTATION = -16;

// Orbits: tilted rings growing from the focus beyond the canvas, with bodies
// on them. A ring is as calm as the text nearest to any part of it.
export const drawOrbits = (
  canvas: QuizBackgroundCanvas,
): QuizBackgroundShape[] => {
  const { focus, unit, diagonal } = canvas;
  const turn = (ORBIT_ROTATION * Math.PI) / 180;
  const shapes: QuizBackgroundShape[] = [];
  let reach = unit * 2.4;

  for (let index = 0; reach < diagonal * 1.1 && index < 9; index += 1) {
    const height = reach * 0.5;

    shapes.push(
      toEllipse(
        { ...focus, rx: reach, ry: height, rotation: ORBIT_ROTATION },
        { stroke: canvas.quiet(focus, reach + unit * 0.15), width: unit * 0.3 },
      ),
    );

    for (let body = 0; body < (index > 1 ? 2 : 1); body += 1) {
      const angle = canvas.random() * Math.PI * 2;
      const along = reach * Math.cos(angle);
      const across = height * Math.sin(angle);
      const point = {
        x: focus.x + along * Math.cos(turn) - across * Math.sin(turn),
        y: focus.y + along * Math.sin(turn) + across * Math.cos(turn),
      };
      const r = unit * (0.4 + canvas.random() * 0.35);

      shapes.push(
        toCircle(
          { ...point, r },
          { fill: canvas.tint(canvas.colorAt(index + body), 0.85, point, r) },
        ),
      );
    }

    reach *= 1.55;
  }

  shapes.push(
    toCircle(
      { ...focus, r: unit * 0.9 },
      { fill: canvas.tint(canvas.colorAt(0), 0.75, focus, unit * 0.9) },
    ),
  );

  return shapes;
};
