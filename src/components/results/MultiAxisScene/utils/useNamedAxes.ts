import type { AxisGroup } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import type { PickerThing } from "@/components/results/ThingPicker/ThingPicker.types";
import { usePoleNames } from "@/utils/module-scene/usePoleNames";
import { hasBothValues } from "@/utils/results/hasBothValues";
import { getDrawnGroups } from "@/utils/results/multi-axis/getDrawnGroups";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { toUniqueNames } from "./toUniqueNames";

type NamedAxis = PickerThing & { axis: AxisGroup["axes"][number] };

// The axes a scene can explain, the ones with percents, as things to pick. An
// axis alone in its group goes by the name of the group, the others by their
// two sides.
export const useNamedAxes = (groups: AxisGroup[]): NamedAxis[] => {
  const getPoleNames = usePoleNames();
  const axes = getDrawnGroups(groups).flatMap(({ name, axes }) =>
    axes.filter(hasBothValues).map((axis) => {
      const { start, end } = getPoleNames(axis);
      const groupName = toSingleLine(name);
      const sides = `${start} / ${end}`;

      return {
        axis,
        name: axes.length === 1 && groupName ? groupName : sides,
        fullName: groupName ? `${groupName}: ${sides}` : sides,
      };
    }),
  );
  const names = toUniqueNames(axes);

  return axes.map(({ axis }, index) => ({
    id: axis.id,
    name: names[index],
    hasPicture: false,
    axis,
  }));
};
