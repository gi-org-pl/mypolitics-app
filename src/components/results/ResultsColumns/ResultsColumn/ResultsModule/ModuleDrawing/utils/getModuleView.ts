import type { DrawnModuleType, ResolvedModule } from "@/types/results";

import type { ModulesComparison } from "../../../../ResultsColumns.types";
import { GROUP_MODULE_TYPES, MODULE_DRAWERS } from "../ModuleDrawing.constants";
import type {
  ModuleDrawer,
  ModuleProps,
  ModuleTexts,
  ModuleView,
} from "../ModuleDrawing.types";
import { findComparedModule } from "./comparison/findComparedModule";

// The component a resolved module is drawn by, and the props it is given:
// one lookup in the table by the type of the module.
//
// With a comparison the props carry the other side as well: what the row of
// the table makes out of the same module resolved from the other result.
// When the other result does not draw that module, it is drawn for one side
// alone. With a group, the module types that can draw several people are
// also handed every other of the group, as `comparisons`.
export const getModuleView = (
  module: ResolvedModule,
  texts: ModuleTexts,
  comparison?: ModulesComparison,
  group: readonly ModulesComparison[] = [],
): ModuleView => {
  // Each row of the table pairs a component with the mappers of its own
  // type. A lookup by the type of a module that can be of any type cannot
  // carry that pairing, so it is restated here, and again for the props.
  const { Component, toProps, toComparison } = MODULE_DRAWERS[
    module.type
  ] as ModuleDrawer<DrawnModuleType>;
  const other = comparison && findComparedModule(module, comparison.modules);
  const props = toProps(module, texts);
  // A friend whose result does not draw the module, or has no value on it,
  // is left out of the group; the others are drawn all the same. Whether it
  // is a group is decided by the people asked for, not by those left, so a
  // group with one friend left still draws that friend rather than falling
  // back to the first, who may be the one left out.
  const comparisons = GROUP_MODULE_TYPES.has(module.type)
    ? group.flatMap((side) => {
        const sideModule = findComparedModule(module, side.modules);
        const entry = sideModule && toComparison(sideModule, side.orientation);

        return entry === undefined ? [] : [entry];
      })
    : [];
  const isGroup = group.length > 1 && comparisons.length > 0;

  return {
    Component,
    props:
      other || isGroup
        ? ({
            ...props,
            ...(other && {
              comparison: toComparison(other, comparison.orientation),
            }),
            ...(isGroup ? { comparisons } : {}),
          } as ModuleProps)
        : props,
  };
};
