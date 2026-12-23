import { lazy } from "react";

import type { ModuleScenes } from "./ModuleInfoDialog.types";

// The scene of each module type: the module as a small toy that follows its
// real rule. A new scene adds a row here; a type without a row keeps the
// illustration with its texts. A scene is a script of its own, asked for
// when its dialog first opens.
export const MODULE_SCENES: ModuleScenes = {
  nolan_chart: lazy(() =>
    import("@/components/results/NolanScene/NolanScene").then(
      ({ NolanScene }) => ({ default: NolanScene }),
    ),
  ),
  double_axis: lazy(() =>
    import("@/components/results/DoubleAxisScene/DoubleAxisScene").then(
      ({ DoubleAxisScene }) => ({ default: DoubleAxisScene }),
    ),
  ),
  archetype: lazy(() =>
    import("@/components/results/ArchetypeScene/ArchetypeScene").then(
      ({ ArchetypeScene }) => ({ default: ArchetypeScene }),
    ),
  ),
  horizontal_bar: lazy(() =>
    import("@/components/results/HorizontalBarScene/HorizontalBarScene").then(
      ({ HorizontalBarScene }) => ({ default: HorizontalBarScene }),
    ),
  ),
  single_axis: lazy(() =>
    import("@/components/results/SingleAxisScene/SingleAxisScene").then(
      ({ SingleAxisScene }) => ({ default: SingleAxisScene }),
    ),
  ),
  traits: lazy(() =>
    import("@/components/results/TraitsScene/TraitsScene").then(
      ({ TraitsScene }) => ({ default: TraitsScene }),
    ),
  ),
  multi_axis: lazy(() =>
    import("@/components/results/MultiAxisScene/MultiAxisScene").then(
      ({ MultiAxisScene }) => ({ default: MultiAxisScene }),
    ),
  ),
};
