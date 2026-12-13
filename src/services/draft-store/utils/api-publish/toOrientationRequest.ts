import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import type { OrientationDraft, QuizDraft } from "@/types/quiz-draft";
import type {
  ApiOrientationRequest,
  ApiOrientationType,
} from "@/types/survey-publish";
import { getDraftOrientationIcon } from "@/utils/orientation-icon/getDraftOrientationIcon";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { toWebAddress } from "@/utils/url/toWebAddress";

import { hasText } from "./hasText";
import { readFilledText } from "./readFilledText";
import { toApiColor } from "./toApiColor";
import { toTranslatableText } from "./toTranslatableText";

// The API's types; a kind it has no type for is sent as an idea and keeps its
// own name in the packed name.
const API_TYPES: Record<string, ApiOrientationType> = {
  organisation: "PARTY",
  idea: "IDEOLOGY",
  identity: "IDENTITY",
  pole: "COMPASS",
};
const FALLBACK_TYPE: ApiOrientationType = "IDEOLOGY";

// The colour a new orientation starts with, for one that has none: the API
// requires a colour.
const FALLBACK_COLOR = ORIENTATION_PALETTE[ORIENTATION_COLOR_ORDER[0] - 1];

// An orientation as the API takes it. What the API has no field for is packed
// as JSON into the fields the app unpacks (`toQuizOrientation`): the name's
// forms, slogan, website and marks into `generalName`, both descriptions into
// `description`, the images' forms into `logoUrl`. An icon of the set is sent
// as its id in `logoUrl`, in place of an image - the app reads it back as the
// icon (`toQuizOrientation`): the one it stores, or for an orientation with
// no look of its own the one that fits its name, as the editor draws it
// (`getDraftOrientationIcon`). An avatar, drawn over an icon, sends no icon.
// The avatar stays local.
export const toOrientationRequest = (
  orientation: OrientationDraft,
  languages: QuizDraft["languages"],
): ApiOrientationRequest => {
  const { supported } = languages;
  const hasType = Object.hasOwn(API_TYPES, orientation.kind);
  const text = (key: string, lang: string) =>
    readFilledText(orientation.copies, key, lang, languages.default) ||
    undefined;
  const address = (key: string) =>
    toWebAddress(readSetting<string>(orientation.config, key, "string"));
  const isMarked = (key: string) =>
    readConfig("orientation", orientation.config, key) === true || undefined;
  const name = (lang: string) =>
    text("name", lang) ?? text("name.m", lang) ?? text("name.f", lang) ?? "";

  const icon = getDraftOrientationIcon(
    orientation.config,
    name(languages.default),
  );
  const imageForms = { m: address("image.m"), f: address("image.f") };
  const image = icon
    ? icon
    : imageForms.m || imageForms.f
      ? JSON.stringify(imageForms)
      : address("image");

  return {
    id: orientation.id,
    type: hasType ? API_TYPES[orientation.kind] : FALLBACK_TYPE,
    generalName: toTranslatableText(supported, (lang) =>
      JSON.stringify({
        name: text("name", lang),
        m: text("name.m", lang),
        f: text("name.f", lang),
        slogan: text("slogan", lang),
        websiteUrl: address("website"),
        isHidden: isMarked("hidden"),
        isOfficial: isMarked("official"),
        kind: hasType ? undefined : orientation.kind,
      }),
    ),
    description: toTranslatableText(supported, (lang) =>
      JSON.stringify({
        short: text("description", lang) ?? name(lang),
        long: text("fullDescription", lang),
      }),
    ),
    color:
      toApiColor(readConfig("orientation", orientation.config, "color")) ??
      FALLBACK_COLOR,
    ...(hasText(orientation.copies, "explanation")
      ? {
          explanation: toTranslatableText(supported, (lang) =>
            readFilledText(
              orientation.copies,
              "explanation",
              lang,
              languages.default,
            ),
          ),
        }
      : {}),
    ...(image === undefined
      ? {}
      : { logoUrl: toTranslatableText(supported, () => image) }),
    linkedOrientations: orientation.linkedOrientationIds,
  };
};
