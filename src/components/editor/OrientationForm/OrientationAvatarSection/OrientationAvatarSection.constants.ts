import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import {
  ORIENTATION_ICONS,
  type OrientationIconId,
} from "@/constants/orientation-icon/orientationIcons";
import type { OrientationOwnLook } from "@/types/editor";

// The choices of the look every orientation has, in the order of the tiles:
// the two styles of the figure, the icon and a party logo of the asset
// library. An orientation that came with its own image or emoji has a fifth
// tile for it.
export const LOOK_CHOICES: readonly {
  value: "01" | "04" | "icon" | "party";
  label: MessageDescriptor;
}[] = [
  { value: "01", label: msg`Postać` },
  { value: "04", label: msg`Sylwetka` },
  { value: "icon", label: msg`Ikona` },
  { value: "party", label: msg`Partia` },
];

export const OWN_LOOK_LABELS: Record<
  OrientationOwnLook["kind"],
  MessageDescriptor
> = {
  image: msg`Obraz`,
  emoji: msg`Emoji`,
};

// What the party tile shows while no party is chosen: a ballot, on the
// orientation's colour.
export const PARTY_PLACEHOLDER_ICON: OrientationIconId = "fa-check-to-slot";

// How many icons the set has, beside the heading of the icon picker.
export const ICON_COUNT = Object.keys(ORIENTATION_ICONS).length;
