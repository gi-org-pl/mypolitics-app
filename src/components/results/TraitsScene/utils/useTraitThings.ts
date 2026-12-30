import { useLingui } from "@lingui/react/macro";

import type { PickerThing } from "@/components/results/ThingPicker/ThingPicker.types";

import type { TraitView } from "../TraitsScene.types";

// The traits as they are picked. Whether the result has a trait is a matter
// of its edge to the eye, and is said to a screen reader.
export const useTraitThings = (views: readonly TraitView[]): PickerThing[] => {
  const { t } = useLingui();

  return views.map(
    ({ orientation: { id, name, imageUrl, color, avatar }, isEarned }) => ({
      id,
      name,
      imageUrl,
      color,
      avatar,
      isMissing: !isEarned,
      label: isEarned ? t`${name}, jest` : t`${name}, nie ma`,
    }),
  );
};
