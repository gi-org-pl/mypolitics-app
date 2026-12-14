import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { AvatarValue } from "@/types/avatar";

// `person` is someone the results compare with (a friend); `character` is an
// orientation that is a person or a figure, such as a candidate.
export type OrientationType =
  | "ideology"
  | "party"
  | "identity"
  | "compass"
  | "person"
  | "character"
  | "value"
  | "style"
  | "place"
  | "other";

export interface OrientationForms {
  masculine?: string;
  feminine?: string;
}

export interface OrientationBase {
  id: string;
  type: OrientationType;
  color?: string;
  description?: string;
  fullDescription?: string;
  slogan?: string;
  websiteUrl?: string;
  isOfficial?: boolean;
  isHidden?: boolean;
  explanation?: string;
  linkedOrientationIds?: string[];
  avatar?: AvatarValue; // an emoji or a drawing of the avatar system, from the API or the editor; wins over the image
  icon?: OrientationIconId; // the icon of the set its image is; the image is that icon drawn (`toOrientationIconUrl`)
}

export interface QuizOrientation extends OrientationBase {
  name?: string;
  nameForms?: OrientationForms;
  imageUrl?: string;
  imageUrlForms?: OrientationForms;
}

export interface Orientation extends OrientationBase {
  name?: string;
  imageUrl?: string;
}

export type DeclaredGender =
  | "female"
  | "male"
  | "other"
  | "prefer_not_to_share";

export interface PersonInput {
  resultId: string;
  name?: string;
  imageUrl?: string;
  color?: string;
}

// What the card of an orientation shows: its name, its short description
// first and the long one behind the card's foot control. An orientation with
// no description still has a card - with its name and "Porównaj".
export interface OrientationDetails {
  name: string; // on one line
  shortText?: string; // as written; the long description where there is no short one. None = no description box
  longText?: string; // as written; only where there is also a short one
}

// An orientation as a list of the editor shows it: a pill or a row.
export type ListedOrientation = Pick<
  Orientation,
  "id" | "name" | "imageUrl" | "color" | "avatar"
>;

// Orientations of one kind, as the caller groups them: "Organizacje" and
// its orientations. Kinds with no orientation are left out by the caller.
export interface OrientationGroup {
  id: string;
  label: string;
  iconUrl?: string; // the kind's icon, where the list shows one
  orientations: readonly ListedOrientation[];
}
