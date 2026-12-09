import type { OrientationFormValues } from "@/types/editor";
import type { OrientationDraft } from "@/types/quiz-draft";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// An orientation as its form shows it, in one language: the texts of that
// language (empty where there is none), its kind, colour and website, and
// the drawing its avatar keys describe - the default emblem when it has none
// (an orientation with an image or an emoji). A symbol it does not store is
// left empty: the best match for the name.
export const toOrientationFormValues = (
  orientation: OrientationDraft,
  lang: string,
): OrientationFormValues => {
  const text = (key: string) =>
    readCopy(orientation.copies, key, lang, lang) ?? "";
  const color = readConfig("orientation", orientation.config, "color");
  const website = readConfig("orientation", orientation.config, "website");

  return {
    name: text("name"),
    kind: orientation.kind,
    color: typeof color === "number" || typeof color === "string" ? color : "",
    description: text("description"),
    fullDescription: text("fullDescription"),
    website: typeof website === "string" ? website : "",
    avatar: readAvatarConfig(orientation.config, ""),
  };
};
