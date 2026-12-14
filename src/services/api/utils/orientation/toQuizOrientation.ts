import { APP_ORIENTATION_TYPES } from "@/constants/quiz-draft";
import type {
  OrientationResponse,
  OrientationTypeResponse,
} from "@/services/api/schemas/orientation";
import { readEditorKeys } from "@/services/api/utils/editor-keys/readEditorKeys";
import type { OrientationType, QuizOrientation } from "@/types/orientation";
import { readAvatarString } from "@/utils/avatar/string/readAvatarString";
import { readIconAvatarString } from "@/utils/avatar/string/readIconAvatarString";
import { toOrientationColor } from "@/utils/orientation/toOrientationColor";
import { DEFAULT_ORIENTATION_ICON } from "@/utils/orientation-icon/getNameIcon";
import { isOrientationIconId } from "@/utils/orientation-icon/isOrientationIconId";
import { toLegacyIconId } from "@/utils/orientation-icon/toLegacyIconId";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";
import { toWebAddress } from "@/utils/url/toWebAddress";

import { toOrientationForms } from "./toOrientationForms";

const ORIENTATION_TYPES: Record<OrientationTypeResponse, OrientationType> = {
  IDEOLOGY: "ideology",
  PARTY: "party",
  IDENTITY: "identity",
  COMPASS: "compass",
  PERSON: "character",
  VALUE: "value",
  STYLE: "style",
  PLACE: "place",
  OTHER: "other",
};

// The icon of the set an image stands for: the id itself, or the old icon
// file the set has an icon for.
const toIcon = (address?: string) => {
  const value = address?.trim();

  return isOrientationIconId(value) ? value : toLegacyIconId(value);
};

// An image is an icon of the app's set, given by its id or by the address of
// an old icon it stands in for (`toLegacyIconId`), drawn for the
// orientation's colour; or an address, read from the app's own image host
// (`toOwnImageUrl`).
const toImageUrl = (address?: string, color?: string): string | undefined =>
  toOrientationIconUrl(toLegacyIconId(address) ?? address, color) ??
  toOwnImageUrl(toWebAddress(address));

// A description that only repeats the name says nothing: the API needs a
// description, so a quiz moved from the old site carries the name of every
// orientation that had none.
const toOwnDescription = (
  description: string | undefined,
  name: string | undefined,
): string | undefined =>
  description !== undefined && description.trim() === name?.trim()
    ? undefined
    : description;

const asText = (value: unknown): string | undefined =>
  typeof value === "string" ? value : undefined;

// An orientation as the app draws it. The API's own fields come first: the
// type, the name, the short description, the image address, the avatar
// string (an avatar, or an icon of the set as its icon kind), and the
// editor's keys in the `config` and `copies` lists (the two
// forms of the name and of the image, the slogan, the full description, the
// website, the hidden and official marks). A quiz published before the API
// had those fields packed them into its texts - the name, the description
// and the image address as JSON, an icon id or an old icon's address in
// place of the image, the editor's kind in the name - and those are still
// read when the fields are not there.
export const toQuizOrientation = (
  response: OrientationResponse,
  options: { isOfficialQuiz: boolean },
): QuizOrientation => {
  const { generalName, logoUrl, description } = response;
  const keys = readEditorKeys(response);

  const plainName = typeof generalName === "string" ? generalName : undefined;
  const plainImage = typeof logoUrl === "string" ? logoUrl : undefined;
  const plainDescription =
    typeof description === "string" ? description : undefined;

  const packedName = typeof generalName === "object" ? generalName : undefined;
  const packedImage = typeof logoUrl === "object" ? logoUrl : undefined;
  const packedDescription =
    typeof description === "object" ? description : undefined;

  const avatar = response.avatar
    ? readAvatarString(response.avatar, DEFAULT_ORIENTATION_ICON)
    : undefined;

  const color = toOrientationColor(response.color);
  const name = plainName ?? packedName?.name;
  const nameForms = toOrientationForms(
    keys.text("name.m") ?? packedName?.m,
    keys.text("name.f") ?? packedName?.f,
  );
  const imageUrlForms = toOrientationForms(
    toImageUrl(asText(keys.setting("image.m")) ?? packedImage?.m, color),
    toImageUrl(asText(keys.setting("image.f")) ?? packedImage?.f, color),
  );
  const icon = readIconAvatarString(response.avatar) ?? toIcon(plainImage);
  const packedKind = packedName?.kind;

  return {
    id: response.id,
    type:
      packedKind !== undefined &&
      Object.hasOwn(APP_ORIENTATION_TYPES, packedKind)
        ? APP_ORIENTATION_TYPES[packedKind]
        : response.type
          ? ORIENTATION_TYPES[response.type]
          : "other",
    name: nameForms ? undefined : name,
    nameForms,
    imageUrl: imageUrlForms ? undefined : toImageUrl(icon ?? plainImage, color),
    imageUrlForms,
    color,
    description: toOwnDescription(
      plainDescription ??
        packedDescription?.short ??
        packedDescription?.shortDescription,
      name,
    ),
    fullDescription:
      keys.text("fullDescription") ??
      packedDescription?.long ??
      packedDescription?.longDescription,
    slogan: keys.text("slogan") ?? packedName?.slogan,
    websiteUrl: toWebAddress(
      asText(keys.setting("website")) ?? packedName?.websiteUrl,
    ),
    isOfficial:
      options.isOfficialQuiz &&
      (keys.mark("official") || packedName?.isOfficial === true),
    isHidden: keys.mark("hidden") || packedName?.isHidden === true,
    explanation: response.explanation,
    avatar,
    icon: imageUrlForms ? undefined : icon,
  };
};
