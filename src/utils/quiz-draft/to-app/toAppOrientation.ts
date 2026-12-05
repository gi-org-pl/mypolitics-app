import { AVATAR_DEFAULT_SYMBOL } from "@/constants/avatar/avatarSymbols";
import { APP_ORIENTATION_TYPES } from "@/constants/quiz-draft";
import type { QuizOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { suggestAvatarSymbols } from "@/utils/avatar/symbols/suggestAvatarSymbols";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";

import { readSetting } from "./readSetting";
import { readText } from "./readText";
import { toForms } from "./toForms";

// An orientation of the draft as the app's orientation, in one language. An
// orientation with any avatar key is drawn with its avatar, read with a
// fallback per key.
export const toAppOrientation = (
  orientation: OrientationDraft,
  lang: string,
  defaultLang: string,
): QuizOrientation => {
  const text = (key: string) =>
    readText(orientation.copies, key, lang, defaultLang);
  const setting = (key: string) =>
    readSetting<string>(orientation.config, key, "string");
  const flag = (key: string) =>
    readSetting<boolean>(orientation.config, key, "boolean");

  return {
    id: orientation.id,
    type: APP_ORIENTATION_TYPES[orientation.kind] ?? "other",
    name: text("name"),
    nameForms: toForms(text("name.m"), text("name.f")),
    imageUrl: setting("image"),
    imageUrlForms: toForms(setting("image.m"), setting("image.f")),
    color: toOrientationColor(
      setting("color") ??
        readSetting<number>(orientation.config, "color", "number"),
    ),
    description: text("description"),
    fullDescription: text("fullDescription"),
    slogan: text("slogan"),
    websiteUrl: setting("website"),
    isOfficial: flag("official") ?? false,
    isHidden: flag("hidden") ?? false,
    explanation: text("explanation"),
    linkedOrientationIds: orientation.linkedOrientationIds,
    avatar: orientation.config.some(({ key }) => key.startsWith("avatar."))
      ? readAvatarConfig(
          orientation.config,
          suggestAvatarSymbols(text("name") ?? "")[0] ?? AVATAR_DEFAULT_SYMBOL,
        )
      : undefined,
  };
};
