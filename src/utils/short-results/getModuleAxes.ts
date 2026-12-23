import type { ResolvedModule } from "@/types/results";
import type { ShortResultsAxis } from "@/types/short-results";

import { toShortResultsAxis } from "./toShortResultsAxis";

// The bars one module gives the card. Of a group of axes that is the first
// one, the headline the result shows before the group is opened. A module
// that has no axes gives none.
export const getModuleAxes = (module: ResolvedModule): ShortResultsAxis[] => {
  if (module.type === "multi_axis") {
    return module.groups.flatMap(({ name, axes: [headline] }) =>
      headline ? [toShortResultsAxis(headline, module.marker, name)] : [],
    );
  }

  if (module.type === "double_axis") {
    return [toShortResultsAxis(module.axis, module.marker)];
  }

  if (module.type === "single_axis") {
    const { entry, marker } = module;

    return [
      {
        id: entry.orientation.id,
        start: entry,
        lead: entry.orientation,
        marker,
      },
    ];
  }

  return [];
};
