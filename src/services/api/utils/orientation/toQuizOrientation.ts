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

const ORIENTATION_TYPES: Record<OrientationTypeResponse, OrientationType> = {
  IDEOLOGY: "ideology",
  PARTY: "party",
  IDENTITY: "identity",
  COMPASS: "compass",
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
    type: response.type ? ORIENTATION_TYPES[response.type] : "other",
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
      plainName ?? packedName?.name,
    ),
    fullDescription:
      packedDescription?.long ?? packedDescription?.longDescription,
    slogan: packedName?.slogan,
    websiteUrl: toWebAddress(packedName?.websiteUrl),
    isOfficial: options.isOfficialQuiz && packedName?.isOfficial === true,
    isHidden: packedName?.isHidden === true,
    explanation: response.explanation,
    avatar,
    icon: avatarIcon ?? (imageUrlForms ? undefined : toIcon(plainImage)),
  };
};
