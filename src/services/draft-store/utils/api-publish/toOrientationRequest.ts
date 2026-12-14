import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import type { OrientationDraft, QuizDraft } from "@/types/quiz-draft";
import type {
  ApiBaseOrientationType,
  ApiOrientationRequest,
  ApiOrientationType,
  SurveyApiFeatures,
} from "@/types/survey-publish";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { toAvatarString } from "@/utils/avatar/string/toAvatarString";
import { getDraftOrientationIcon } from "@/utils/orientation-icon/getDraftOrientationIcon";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

import { hasText } from "./hasText";
import { readFilledText } from "./readFilledText";
import { toApiColor } from "./toApiColor";
import { toEditorKeys } from "./toEditorKeys";
import { toTranslatableText } from "./toTranslatableText";

// The API's type of every kind of the editor, once the API has the added
// types; before, the kinds it has a type for, and an idea for the rest.
const API_TYPES: Record<string, ApiOrientationType> = {
  organisation: "PARTY",
  idea: "IDEOLOGY",
  identity: "IDENTITY",
  pole: "COMPASS",
  character: "PERSON",
  value: "VALUE",
  style: "STYLE",
  place: "PLACE",
  other: "OTHER",
};
const BASE_API_TYPES: Record<string, ApiBaseOrientationType> = {
  organisation: "PARTY",
  idea: "IDEOLOGY",
  identity: "IDENTITY",
  pole: "COMPASS",
};
const FALLBACK_TYPE: ApiOrientationType = "OTHER";
const BASE_FALLBACK_TYPE: ApiBaseOrientationType = "IDEOLOGY";

// The colour a new orientation starts with, for one that has none: the API
// requires a colour.
const FALLBACK_COLOR = ORIENTATION_PALETTE[ORIENTATION_COLOR_ORDER[0] - 1];

// The keys sent in fields of their own; every other key of the orientation
// goes in its `config` and `copies` lists.
const COVERED_KEYS = {
  config: ["color", "icon", "image", "avatar.*"],
  copies: ["name", "description", "explanation"],
};

// An orientation as the API takes it, every field in the API's own type:
// the name and the short description as plain texts in every language, the
// image as an https address, the avatar as its string, the icon as its id.
// The icon is the one the editor draws: the one it stores, or for an
// orientation with no look of its own the one that fits its name
// (`getDraftOrientationIcon`). The icon, the added types and the lists of
// the other keys go only to an API that has them (`features`); without the
// lists, those keys stay in the draft.
export const toOrientationRequest = (
  orientation: OrientationDraft,
  languages: QuizDraft["languages"],
  features: SurveyApiFeatures,
): ApiOrientationRequest => {
  const { supported } = languages;
  const text = (key: string, lang: string) =>
    readFilledText(orientation.copies, key, lang, languages.default);
  const name = (lang: string) =>
    text("name", lang) || text("name.m", lang) || text("name.f", lang);
  const defaultName = name(languages.default);
  const image = readSetting<string>(orientation.config, "image", "string");
  const icon = getDraftOrientationIcon(orientation.config, defaultName);
  const drawing = readAvatarKeys(orientation.config, getNameIcon(defaultName));
  const avatar = drawing ? toAvatarString(drawing) : undefined;
  const type = features.orientationIcon
    ? (API_TYPES[orientation.kind] ?? FALLBACK_TYPE)
    : (BASE_API_TYPES[orientation.kind] ?? BASE_FALLBACK_TYPE);

  return {
    id: orientation.id,
    type,
    generalName: toTranslatableText(supported, name),
    description: toTranslatableText(
      supported,
      (lang) => text("description", lang) || name(lang),
    ),
    color:
      toApiColor(readConfig("orientation", orientation.config, "color")) ??
      FALLBACK_COLOR,
    ...(hasText(orientation.copies, "explanation")
      ? {
          explanation: toTranslatableText(supported, (lang) =>
            text("explanation", lang),
          ),
        }
      : {}),
    ...(image !== undefined && isHttpsAddress(image.trim())
      ? { logoUrl: image.trim() }
      : {}),
    ...(avatar === undefined ? {} : { avatar }),
    ...(features.orientationIcon && icon !== undefined ? { icon } : {}),
    ...(features.editorKeys ? toEditorKeys(orientation, COVERED_KEYS) : {}),
    linkedOrientations: orientation.linkedOrientationIds,
  };
};
