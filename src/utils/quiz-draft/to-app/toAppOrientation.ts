import { APP_ORIENTATION_TYPES } from "@/constants/quiz-draft";
import type { QuizOrientation } from "@/types/orientation";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { getDraftOrientationIcon } from "@/utils/orientation-icon/getDraftOrientationIcon";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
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
  const icon = getDraftOrientationIcon(orientation.config, text("name") ?? "");
  const color = toOrientationColor(
    setting("color") ??
      readSetting<number>(orientation.config, "color", "number"),
  );

  return {
    id: orientation.id,
    type: Object.hasOwn(APP_ORIENTATION_TYPES, orientation.kind)
      ? APP_ORIENTATION_TYPES[orientation.kind]
      : "other",
    name: text("name"),
    nameForms: toForms(text("name.m"), text("name.f")),
    // An icon of the app's set is drawn in place of the image; one with no
    // look of its own is drawn with the icon that fits its name.
    imageUrl: toOrientationIconUrl(icon, color) ?? image("image"),
    imageUrlForms: toForms(image("image.m"), image("image.f")),
    color,
    description: text("description"),
    fullDescription: text("fullDescription"),
    slogan: text("slogan"),
    websiteUrl: setting("website"),
    isOfficial: flag("official") ?? false,
    isHidden: flag("hidden") ?? false,
    explanation: text("explanation"),
    linkedOrientationIds: orientation.linkedOrientationIds,
    icon,
    avatar: readAvatarKeys(orientation.config, getNameIcon(text("name") ?? "")),
  };
};
