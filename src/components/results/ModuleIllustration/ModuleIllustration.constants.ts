import type { DrawnModuleType } from "@/types/results";

import { ArchetypeIllustration } from "./ArchetypeIllustration/ArchetypeIllustration";
import { DoubleAxisIllustration } from "./DoubleAxisIllustration/DoubleAxisIllustration";
import { HorizontalBarIllustration } from "./HorizontalBarIllustration/HorizontalBarIllustration";
import type { ModuleIllustrationEntry } from "./ModuleIllustration.types";
import { MultiAxisIllustration } from "./MultiAxisIllustration/MultiAxisIllustration";
import { NolanIllustration } from "./NolanIllustration/NolanIllustration";
import { SingleAxisIllustration } from "./SingleAxisIllustration/SingleAxisIllustration";
import { TraitsIllustration } from "./TraitsIllustration/TraitsIllustration";

// The illustration of each module type. A new type adds a row here, or
// none: a type without a row has no illustration. The compass is square, so
// it gets a frame that keeps it at the size of a small map instead of the
// width of the dialog.
export const MODULE_ILLUSTRATIONS: Partial<
  Record<DrawnModuleType, ModuleIllustrationEntry>
> = {
  single_axis: { Illustration: SingleAxisIllustration },
  double_axis: { Illustration: DoubleAxisIllustration },
  multi_axis: { Illustration: MultiAxisIllustration },
  horizontal_bar: { Illustration: HorizontalBarIllustration },
  nolan_chart: {
    Illustration: NolanIllustration,
    frameClassName: "mx-auto max-w-56",
  },
  archetype: { Illustration: ArchetypeIllustration },
  traits: { Illustration: TraitsIllustration },
};
