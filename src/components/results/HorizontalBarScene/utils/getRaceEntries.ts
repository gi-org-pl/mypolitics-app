import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { ResultEntry } from "@/types/results";
import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { RACE_SIZE } from "../HorizontalBarScene.constants";
import type { Race } from "../HorizontalBarScene.types";

const toRacers = (entries: readonly ResultEntry[]): ResultEntry[] =>
  sortRankedEntries(entries).slice(0, RACE_SIZE);

// The first results of a ranking, or of its first category in which there
// is someone to race with.
export const getRaceEntries = (
  module: ResolvedModuleOf<"horizontal_bar">,
): Race => {
  if (!("categories" in module)) return { racers: toRacers(module.entries) };

  const races = module.categories.map(({ name, entries }) => ({
    racers: toRacers(entries),
    category: toSingleLine(name) || undefined,
  }));

  return (
    races.find(({ racers }) => racers.length > 1) ?? races[0] ?? { racers: [] }
  );
};
