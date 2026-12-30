import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { DoubleAxisScene } from "@/components/results/DoubleAxisScene/DoubleAxisScene";
import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { ThingPicker } from "@/components/results/ThingPicker/ThingPicker";

import { useNamedAxes } from "./utils/useNamedAxes";

interface MultiAxisSceneProps {
  module: ResolvedModuleOf<"multi_axis">;
}

// One axis of the module at a time, explained as an axis that stands alone.
// Every axis has questions of its own, so picking one plays its own bar.
export const MultiAxisScene = ({ module }: MultiAxisSceneProps) => {
  const { t } = useLingui();
  const things = useNamedAxes(module.groups);
  const [pickedId, setPickedId] = useState(things[0]?.id);
  const picked = things.find(({ id }) => id === pickedId) ?? things[0];

  if (!picked) return null;

  return (
    <DoubleAxisScene
      module={{ ...module, type: "double_axis", axis: picked.axis }}
      picker={
        things.length > 1 ? (
          <ThingPicker
            label={t`Osie`}
            things={things}
            picked={picked.id}
            onPick={setPickedId}
          />
        ) : undefined
      }
    />
  );
};
