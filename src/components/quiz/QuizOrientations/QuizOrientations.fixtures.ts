import type { Orientation } from "@/types/orientation";
import type { ResultModule, ResultModuleType } from "@/types/results";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

// A result module that lists orientations.
export const createResultModule = (
  type: ResultModuleType,
  orientationIds: string[],
  overrides: Partial<ResultModule> = {},
): ResultModule => ({
  id: `${type}-${orientationIds.join("-")}`,
  type,
  position: 0,
  column: "start",
  orientationIds,
  axisIds: [],
  config: {},
  copies: {},
  ...overrides,
});

const COLORS = ["#4C75B2", "#B24C4C", "#48788D", "#8A6D3B", "#6F488D"];

// Orientations of one type, each with a description, named in order.
export const createOrientations = (
  type: Orientation["type"],
  names: readonly string[],
): Orientation[] =>
  names.map((name, index) =>
    createOrientation(`${type}-${index}`, name, {
      type,
      color: COLORS[index % COLORS.length],
      description: `${name}: opis tego, co oznacza ten wynik.`,
    }),
  );

// A quiz whose result has a module for each list of orientations: the first
// is the main result.
export const createQuizOfGroups = (
  ...groups: { title: string; orientations: Orientation[] }[]
) =>
  createSurvey({
    orientations: groups.flatMap(({ orientations }) => orientations),
    resultModules: groups.map(({ title, orientations }, index) =>
      createResultModule(
        index === 0 ? "horizontal_bar" : "traits",
        orientations.map(({ id }) => id),
        { copies: { title } },
      ),
    ),
  });
