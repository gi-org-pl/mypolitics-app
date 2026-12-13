import type { OrientationFormValues } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

import { removeConfigValue } from "./removeConfigValue";
import { setConfigValue } from "./setConfigValue";
import { setOrientationAvatar } from "./setOrientationAvatar";
import { updateEntityKeys } from "./updateEntityKeys";

const AVATAR_KEY_PREFIX = "avatar.";

// Writes the look the orientation form chose, so that the app draws the
// orientation with it. The avatar replaces the avatar keys and drops the
// icon. The icon is written as its id - an icon never chosen as the best
// match for the name then - and drops the avatar keys, which would be drawn
// instead; the image stays, behind the icon. The party look writes the
// address of the party logo as the image and drops the avatar keys and the
// icon. The own look drops both, so the emoji or the image it came with is
// drawn again - the image written back where a party logo replaced it.
export const setOrientationLook = (
  draft: QuizDraft,
  id: string,
  values: Pick<
    OrientationFormValues,
    "look" | "avatar" | "icon" | "party" | "own" | "name"
  >,
): QuizDraft => {
  const ref = { entity: "orientation", id } as const;
  const withoutAvatar = (keepEmoji: boolean) =>
    updateEntityKeys(draft, ref, (lists) => ({
      ...lists,
      config: lists.config.filter(
        ({ key }) =>
          !key.startsWith(AVATAR_KEY_PREFIX) ||
          (keepEmoji && key === "avatar.emoji"),
      ),
    }));

  switch (values.look) {
    case "avatar":
      return removeConfigValue(
        setOrientationAvatar(draft, id, values.avatar),
        ref,
        "icon",
      );
    case "icon":
      return setConfigValue(
        withoutAvatar(false),
        ref,
        "icon",
        values.icon || getNameIcon(values.name),
      );
    case "party":
      return setConfigValue(
        removeConfigValue(withoutAvatar(false), ref, "icon"),
        ref,
        "image",
        values.party,
      );
    case "own": {
      const withoutIcon = removeConfigValue(withoutAvatar(true), ref, "icon");

      return values.own?.kind === "image"
        ? setConfigValue(withoutIcon, ref, "image", values.own.address)
        : withoutIcon;
    }
  }
};
