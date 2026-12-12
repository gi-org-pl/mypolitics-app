import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { ORIENTATION_ICONS } from "@/constants/orientation-icon/orientationIcons";
import type { OrientationOwnLook } from "@/types/editor";

// The choices of the look every orientation has, in the order of the tiles:
// the two styles of the figure and the icon. An orientation that came with
// its own image or emoji has a fourth tile for it.
export const LOOK_CHOICES: readonly {
  value: "01" | "04" | "icon";
  label: MessageDescriptor;
}[] = [
  { value: "01", label: msg`Postać` },
  { value: "04", label: msg`Sylwetka` },
  { value: "icon", label: msg`Ikona` },
];

export const OWN_LOOK_LABELS: Record<
  OrientationOwnLook["kind"],
  MessageDescriptor
> = {
  image: msg`Obraz`,
  emoji: msg`Emoji`,
};

// How many icons the set has, beside the heading of the icon picker.
export const ICON_COUNT = Object.keys(ORIENTATION_ICONS).length;
