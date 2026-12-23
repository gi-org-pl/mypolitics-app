import { useLingui } from "@lingui/react/macro";

import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";

import { SAMPLE_RACERS } from "../HorizontalBarScene.constants";
import type { Race } from "../HorizontalBarScene.types";
import { getRaceEntries } from "./getRaceEntries";

// The race of a module, or a sample one when it has nobody to rank.
export const useRace = (module: ResolvedModuleOf<"horizontal_bar">): Race => {
  const { t } = useLingui();
  const race = getRaceEntries(module);

  if (race.racers.length > 0) return race;

  return {
    racers: SAMPLE_RACERS.map(({ letter, value }) => ({
      orientation: { id: letter, type: "other", name: t`Wynik ${letter}` },
      value,
    })),
  };
};
