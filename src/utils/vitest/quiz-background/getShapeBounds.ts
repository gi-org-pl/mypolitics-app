import type {
  QuizBackgroundRect,
  QuizBackgroundShape,
} from "@/types/quiz-background";

const NUMBER_PATTERN = /-?\d+(?:\.\d+)?/g;

// The box a shape of a background may paint in, for tests: its geometry and
// half its line width around it. A path counts its control points, so its
// box is never smaller than what it paints.
export const getShapeBounds = (
  shape: QuizBackgroundShape,
): QuizBackgroundRect => {
  const value = (name: string) => Number(shape.attributes[name] ?? 0);
  const margin = value("strokeWidth") / 2;
  const grow = (box: QuizBackgroundRect): QuizBackgroundRect => ({
    x: box.x - margin,
    y: box.y - margin,
    width: box.width + 2 * margin,
    height: box.height + 2 * margin,
  });

  if (shape.element === "circle" || shape.element === "ellipse") {
    const reach =
      shape.element === "circle"
        ? value("r")
        : Math.max(value("rx"), value("ry"));

    return grow({
      x: value("cx") - reach,
      y: value("cy") - reach,
      width: 2 * reach,
      height: 2 * reach,
    });
  }

  if (shape.element === "rect") {
    return grow({
      x: value("x"),
      y: value("y"),
      width: value("width"),
      height: value("height"),
    });
  }

  const numbers = (String(shape.attributes.d).match(NUMBER_PATTERN) ?? []).map(
    Number,
  );
  const xs = numbers.filter((_, index) => index % 2 === 0);
  const ys = numbers.filter((_, index) => index % 2 === 1);
  const left = Math.min(...xs);
  const top = Math.min(...ys);

  return grow({
    x: left,
    y: top,
    width: Math.max(...xs) - left,
    height: Math.max(...ys) - top,
  });
};
