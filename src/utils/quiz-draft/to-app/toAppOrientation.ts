import { APP_ORIENTATION_TYPES } from "@/constants/quiz-draft";
import type { QuizOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { getNameSymbol } from "@/utils/avatar/symbols/getNameSymbol";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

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
  // An image is read from the app's own image host (`toOwnImageUrl`); the
  // draft keeps the address it was given.
  const image = (key: string) => toOwnImageUrl(setting(key));
  const flag = (key: string) =>
    readSetting<boolean>(orientation.config, key, "boolean");

  return {
    id: orientation.id,
    type: APP_ORIENTATION_TYPES[orientation.kind] ?? "other",
    name: text("name"),
    nameForms: toForms(text("name.m"), text("name.f")),
    imageUrl: image("image"),
    imageUrlForms: toForms(image("image.m"), image("image.f")),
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
    avatar: readAvatarKeys(
      orientation.config,
      getNameSymbol(text("name") ?? ""),
    ),
  };
};
