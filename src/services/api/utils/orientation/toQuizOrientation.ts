import { APP_ORIENTATION_TYPES } from "@/constants/quiz-draft";
import type {
  OrientationResponse,
  OrientationTypeResponse,
} from "@/services/api/schemas/orientation";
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

// The API's PERSON is a figure such as a candidate, not someone the results
// compare with (`person`).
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

// The type of an orientation: the API's, or for one the editor sent as
// IDEOLOGY before the API had its type, the kind packed with its name.
const toType = (
  type: OrientationTypeResponse | undefined,
  packedKind: string | undefined,
): OrientationType => {
  if (
    type === "IDEOLOGY" &&
    packedKind !== undefined &&
    Object.hasOwn(APP_ORIENTATION_TYPES, packedKind)
  ) {
    return APP_ORIENTATION_TYPES[packedKind];
  }

  return type ? ORIENTATION_TYPES[type] : "other";
};

// An image is an icon of the app's set, given by its id or by the address of
// an old icon it stands in for (`toLegacyIconId`), drawn for the
// orientation's colour; or an address, read from the app's own image host
// (`toOwnImageUrl`).
// The icon of the set an image stands for: the id itself, or the old icon
// file the set has an icon for.
const toIcon = (address?: string) => {
  const value = address?.trim();

  return isOrientationIconId(value) ? value : toLegacyIconId(value);
};

const toImageUrl = (address?: string, color?: string): string | undefined =>
  toOrientationIconUrl(toLegacyIconId(address) ?? address, color) ??
  toOwnImageUrl(toWebAddress(address));

// A description that only repeats the name, or a form of it, says nothing: the
// API needs a description, so a quiz moved from the old site and one the editor
// sends carry the name of every orientation that had none.
const toOwnDescription = (
  description: string | undefined,
  names: readonly (string | undefined)[],
): string | undefined =>
  names.some((name) => name?.trim() === description?.trim())
    ? undefined
    : description;

// An orientation of a quiz as the app draws it. Its fields come from the
// API's fields first, and from what a quiz published before packs as JSON
// into its name, image and description (legacy read path): the masculine and
// feminine forms of a name and an image, which have no field, come only from
// there.
export const toQuizOrientation = (
  response: OrientationResponse,
  options: { isOfficialQuiz: boolean },
): QuizOrientation => {
  const { generalName, logoUrl, description } = response;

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
  const nameForms = toOrientationForms(packedName?.m, packedName?.f);
  // An icon the avatar string names is drawn instead of any image.
  const avatarIcon = readIconAvatarString(response.avatar);
  // A gendered image: the masculine form in `logoUrl` and the feminine one
  // packed with the name, or, in quizzes sent before, both packed in
  // `logoUrl`.
  const imageUrlForms = avatarIcon
    ? undefined
    : packedName?.imageF
      ? toOrientationForms(
          toImageUrl(plainImage, color),
          toImageUrl(packedName.imageF, color),
        )
      : toOrientationForms(
          toImageUrl(packedImage?.m, color),
          toImageUrl(packedImage?.f, color),
        );

  return {
    id: response.id,
    type: toType(response.type, packedName?.kind),
    name: nameForms ? undefined : (plainName ?? packedName?.name),
    nameForms,
    imageUrl: imageUrlForms
      ? undefined
      : toImageUrl(avatarIcon ?? plainImage, color),
    imageUrlForms,
    color,
    description: toOwnDescription(
      plainDescription ??
        packedDescription?.short ??
        packedDescription?.shortDescription,
      [plainName, packedName?.name, packedName?.m, packedName?.f],
    ),
    fullDescription:
      response.longDescription ??
      packedDescription?.long ??
      packedDescription?.longDescription,
    slogan: response.slogan ?? packedName?.slogan,
    websiteUrl: toWebAddress(response.website ?? packedName?.websiteUrl),
    isOfficial:
      options.isOfficialQuiz &&
      (response.isOfficial === true || packedName?.isOfficial === true),
    isHidden: response.isHidden === true || packedName?.isHidden === true,
    explanation: response.explanation,
    avatar,
    icon: avatarIcon ?? (imageUrlForms ? undefined : toIcon(plainImage)),
  };
};
