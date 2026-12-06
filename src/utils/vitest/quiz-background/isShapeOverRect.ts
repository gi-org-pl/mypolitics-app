import type {
  QuizBackgroundPoint,
  QuizBackgroundRect,
  QuizBackgroundShape,
} from "@/types/quiz-background";
import { getDistanceToRect } from "@/utils/quiz-background/canvas/getDistanceToRect";

import { getShapeBounds } from "./getShapeBounds";

const COMMAND_PATTERN = /([MLCQZ])([^MLCQZ]*)/g;
const NUMBER_PATTERN = /-?\d+(?:\.\d+)?/g;

// The shortest distance from a straight segment to a rectangle, by sampling
// the segment finely enough for a test.
const getSegmentDistance = (
  from: QuizBackgroundPoint,
  to: QuizBackgroundPoint,
  rect: QuizBackgroundRect,
): number => {
  let nearest = Number.POSITIVE_INFINITY;

  for (let step = 0; step <= 64; step += 1) {
    const share = step / 64;

    nearest = Math.min(
      nearest,
      getDistanceToRect(
        {
          x: from.x + (to.x - from.x) * share,
          y: from.y + (to.y - from.y) * share,
        },
        rect,
      ),
    );
  }

  return nearest;
};

// Whether a point lies inside a polygon (even-odd rule).
const isInsidePolygon = (
  point: QuizBackgroundPoint,
  polygon: readonly QuizBackgroundPoint[],
): boolean => {
  let isInside = false;

  for (
    let index = 0, last = polygon.length - 1;
    index < polygon.length;
    last = index, index += 1
  ) {
    const a = polygon[index];
    const b = polygon[last];

    if (
      a.y > point.y !== b.y > point.y &&
      point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x
    ) {
      isInside = !isInside;
    }
  }

  return isInside;
};

// Whether a shape of a background may paint inside a rectangle, for tests. A
// curve is taken as the polygon of its control points, which holds it; a
// filled path also covers what its outline encloses.
export const isShapeOverRect = (
  shape: QuizBackgroundShape,
  rect: QuizBackgroundRect,
): boolean => {
  const value = (name: string) => Number(shape.attributes[name] ?? 0);
  const margin = value("strokeWidth") / 2;

  if (shape.element === "circle") {
    return (
      getDistanceToRect({ x: value("cx"), y: value("cy") }, rect) <=
      value("r") + margin
    );
  }

  if (shape.element !== "path") {
    const box = getShapeBounds(shape);

    return (
      box.x < rect.x + rect.width &&
      rect.x < box.x + box.width &&
      box.y < rect.y + rect.height &&
      rect.y < box.y + box.height
    );
  }

  const points: QuizBackgroundPoint[] = [];
  let isNear = false;

  for (const [, command, rest] of String(shape.attributes.d).matchAll(
    COMMAND_PATTERN,
  )) {
    const numbers = (rest.match(NUMBER_PATTERN) ?? []).map(Number);
    const added: QuizBackgroundPoint[] = [];

    for (let index = 0; index + 1 < numbers.length; index += 2) {
      added.push({ x: numbers[index], y: numbers[index + 1] });
    }

    if (command === "Z") added.push(points[0]);

    for (const point of added) {
      const previous = points.at(-1);

      if (
        previous !== undefined &&
        command !== "M" &&
        getSegmentDistance(previous, point, rect) <= margin
      ) {
        isNear = true;
      }

      if (previous === undefined && getDistanceToRect(point, rect) <= margin) {
        isNear = true;
      }

      points.push(point);
    }
  }

  if (isNear || shape.attributes.fill === "none") return isNear;

  const corners = [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x, y: rect.y + rect.height },
    { x: rect.x + rect.width, y: rect.y + rect.height },
    { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 },
  ];

  return corners.some((corner) => isInsidePolygon(corner, points));
};
