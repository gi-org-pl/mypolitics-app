import type { MessageDescriptor } from "@lingui/core";

import type {
  OrientationDrawnLook,
  OrientationFormValues,
} from "@/types/editor";

import {
  LOOK_CHOICES,
  OWN_LOOK_LABELS,
} from "../OrientationAvatarSection.constants";
import { toShownLook } from "./toShownLook";

type LookValues = Pick<
  OrientationFormValues,
  "look" | "avatar" | "icon" | "party" | "own"
>;

// The tiles of the look: the figure, the silhouette, the icon and the party
// logo, then the orientation's own image or emoji when it came with one - each with the
// orientation drawn as that tile would draw it.
export const toLookChoices = (
  values: LookValues,
  name: string,
  color: string | undefined,
): {
  value: string;
  label: MessageDescriptor;
  look: OrientationDrawnLook;
}[] => [
  ...LOOK_CHOICES.map(({ value, label }) => {
    const chosen: LookValues =
      value === "icon" || value === "party"
        ? { ...values, look: value }
        : {
            ...values,
            look: "avatar",
            avatar: { ...values.avatar, style: value },
          };

    return { value, label, look: toShownLook(chosen, name, color) };
  }),
  ...(values.own
    ? [
        {
          value: "own",
          label: OWN_LOOK_LABELS[values.own.kind],
          look: toShownLook({ ...values, look: "own" }, name, color),
        },
      ]
    : []),
];
