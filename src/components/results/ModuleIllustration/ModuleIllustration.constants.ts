import type { ComponentType } from "react";

import type { DrawnModuleType } from "@/types/results";

import { ArchetypeIllustration } from "./ArchetypeIllustration/ArchetypeIllustration";
import { DoubleAxisIllustration } from "./DoubleAxisIllustration/DoubleAxisIllustration";
import { HorizontalBarIllustration } from "./HorizontalBarIllustration/HorizontalBarIllustration";
import { MultiAxisIllustration } from "./MultiAxisIllustration/MultiAxisIllustration";
import { NolanIllustration } from "./NolanIllustration/NolanIllustration";
import { SingleAxisIllustration } from "./SingleAxisIllustration/SingleAxisIllustration";
import { TraitsIllustration } from "./TraitsIllustration/TraitsIllustration";

// The illustration of each module type. A new type adds a row here, or
// none: a type without a row has no illustration.
export const MODULE_ILLUSTRATIONS: Partial<
  Record<DrawnModuleType, ComponentType>
> = {
  single_axis: SingleAxisIllustration,
  double_axis: DoubleAxisIllustration,
  multi_axis: MultiAxisIllustration,
  horizontal_bar: HorizontalBarIllustration,
  nolan_chart: NolanIllustration,
  archetype: ArchetypeIllustration,
  traits: TraitsIllustration,
};
