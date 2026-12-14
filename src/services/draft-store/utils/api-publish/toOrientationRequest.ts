import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import type { OrientationDraft, QuizDraft } from "@/types/quiz-draft";
import type {
  ApiOrientationRequest,
  ApiOrientationType,
} from "@/types/survey-publish";
import { readAvatarKeys } from "@/utils/avatar/config/readAvatarKeys";
import { toAvatarString } from "@/utils/avatar/string/toAvatarString";
import { toIconAvatarString } from "@/utils/avatar/string/toIconAvatarString";
import { getDraftOrientationIcon } from "@/utils/orientation-icon/getDraftOrientationIcon";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";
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
// forms, slogan, website, marks and the feminine form of the image into
// `generalName`, both descriptions into `description`. `logoUrl` is only an
// https address of an image, as the API types it: the image, or the masculine
// form of a gendered one. How the orientation is drawn goes in `avatar`, as
// the avatar string: its avatar, or else the icon of the set the editor draws
// - the one it stores, or for an orientation with no look of its own the one
// that fits its name (`getDraftOrientationIcon`) - as the string's icon kind.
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
  const https = (key: string) => {
    const value = address(key);

    return value !== undefined && isHttpsAddress(value) ? value : undefined;
  };
  const imageF = https("image.f");
  const image = https("image.m") ?? (imageF ? undefined : https("image"));
  const drawing = readAvatarKeys(
    orientation.config,
    getNameIcon(name(languages.default)),
  );
  const avatar = drawing
    ? toAvatarString(drawing)
    : icon && toIconAvatarString(icon);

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
        imageF,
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
    ...(image === undefined ? {} : { logoUrl: image }),
    ...(avatar ? { avatar } : {}),
    linkedOrientations: orientation.linkedOrientationIds,
  };
};
