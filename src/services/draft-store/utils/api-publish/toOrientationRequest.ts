import {
  ORIENTATION_COLOR_ORDER,
  ORIENTATION_PALETTE,
} from "@/constants/color";
import { API_ORIENTATION_TYPES, EMPTY_API_TEXT } from "@/constants/draft-store";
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
import { toPublicHttpsAddress } from "@/utils/url/toPublicHttpsAddress";

import { hasText } from "./hasText";
import { readFilledText } from "./readFilledText";
import { toApiColor } from "./toApiColor";
import { toTranslatableText } from "./toTranslatableText";

const FALLBACK_TYPE: ApiOrientationType = "OTHER";

// The colour a new orientation starts with, for one that has none: the API
// requires a colour.
const FALLBACK_COLOR = ORIENTATION_PALETTE[ORIENTATION_COLOR_ORDER[0] - 1];

const GENDERED_NAME_KEYS = ["name.m", "name.f"];

// An orientation as the API takes it, every key in a field of its own. The
// API replaces the whole orientation on an update, so every field is sent.
// `logoUrl` and `website` are only public https addresses, as the API types
// them; anything else stays in the draft and is not sent. How the orientation is
// drawn goes in `avatar`, as the avatar string: its avatar, or else the icon
// of the set the editor draws - the one it stores, or for an orientation with
// no look of its own the one that fits its name (`getDraftOrientationIcon`) -
// as the string's icon kind.
// The masculine and feminine forms of a name and an image, which quizzes
// published before carry and the editor does not edit, have no field: an
// orientation that has them keeps them packed as JSON in `generalName`, as
// the app reads them (`toQuizOrientation`), with the masculine image in
// `logoUrl`.
export const toOrientationRequest = (
  orientation: OrientationDraft,
  languages: QuizDraft["languages"],
): ApiOrientationRequest => {
  const { supported } = languages;
  const text = (key: string, lang: string) =>
    readFilledText(orientation.copies, key, lang, languages.default) ||
    undefined;
  // An optional text, sent only when some language has it.
  const translated = (key: string) =>
    hasText(orientation.copies, key)
      ? toTranslatableText(supported, (lang) =>
          readFilledText(orientation.copies, key, lang, languages.default),
        )
      : undefined;
  const https = (key: string) => {
    const value = readSetting<string>(orientation.config, key, "string");

    return value === undefined ? undefined : toPublicHttpsAddress(value);
  };
  const isMarked = (key: string) =>
    readConfig("orientation", orientation.config, key) === true;
  const name = (lang: string) =>
    text("name", lang) ?? text("name.m", lang) ?? text("name.f", lang);
  // A form hides the plain name when it is read, so beside a plain name only
  // the forms of this language and of the default one go, as the editor draws
  // it: a new name in one language leaves the forms of the others.
  const form = (key: string, lang: string) =>
    readFilledText(
      text("name", lang) === undefined
        ? orientation.copies
        : orientation.copies.filter((copy) =>
            [lang, languages.default].includes(copy.lang),
          ),
      key,
      lang,
      languages.default,
    ) || undefined;

  const icon = getDraftOrientationIcon(
    orientation.config,
    name(languages.default) ?? "",
  );
  const imageF = https("image.f");
  const image = https("image.m") ?? (imageF ? undefined : https("image"));
  const drawing = readAvatarKeys(
    orientation.config,
    getNameIcon(name(languages.default) ?? ""),
  );
  const avatar = drawing
    ? toAvatarString(drawing)
    : icon && toIconAvatarString(icon);
  const hasForms =
    imageF !== undefined ||
    GENDERED_NAME_KEYS.some((key) => hasText(orientation.copies, key));
  const website = https("website");
  const longDescription = translated("fullDescription");
  const slogan = translated("slogan");
  const explanation = translated("explanation");

  return {
    id: orientation.id,
    type: Object.hasOwn(API_ORIENTATION_TYPES, orientation.kind)
      ? API_ORIENTATION_TYPES[orientation.kind]
      : FALLBACK_TYPE,
    generalName: toTranslatableText(supported, (lang) =>
      hasForms
        ? JSON.stringify({
            name: text("name", lang),
            m: form("name.m", lang),
            f: form("name.f", lang),
            imageF,
          })
        : (name(lang) ?? EMPTY_API_TEXT),
    ),
    description: toTranslatableText(
      supported,
      (lang) => text("description", lang) ?? name(lang) ?? EMPTY_API_TEXT,
    ),
    color:
      toApiColor(readConfig("orientation", orientation.config, "color")) ??
      FALLBACK_COLOR,
    ...(explanation ? { explanation } : {}),
    ...(longDescription ? { longDescription } : {}),
    ...(slogan ? { slogan } : {}),
    ...(website ? { website } : {}),
    ...(image === undefined ? {} : { logoUrl: image }),
    ...(avatar ? { avatar } : {}),
    isHidden: isMarked("hidden"),
    isOfficial: isMarked("official"),
    linkedOrientations: orientation.linkedOrientationIds.filter(
      (id) => id !== orientation.id,
    ),
  };
};
