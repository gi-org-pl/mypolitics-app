import type { OrientationAvatarSize } from "./OrientationAvatar.types";

// The size of the disc: 24 px in a list of orientations, 28 px in an
// orientation pill of the editor, 32 px where it names a side of a comparison,
// 40 px at an axis end of the editor on a phone, 56 px (40 px from the
// tablet up) for an example of the quiz landing, 128 px (160 px from
// the tablet up) where an illustration of the quiz landing shows an identity.
export const AVATAR_SIZE_CLASS_NAMES: Record<OrientationAvatarSize, string> = {
  small: "size-6",
  pill: "size-7",
  regular: "size-8",
  large: "size-10",
  hero: "size-32 md:size-40",
  // The symbol of an example of the quiz landing: 56 px alone on a phone,
  // 40 px beside its name from the tablet up.
  example: "size-14 md:size-10",
  // The row of orientations along the bottom edge of a quiz card: 36 px on a
  // phone, 44 px from the tablet up.
  card: "size-9 md:size-11",
  // The one orientation in the thumbnail of a quiz's row in a list: 44 px.
  thumbnail: "size-11",
  // The orientation in a small thumbnail of a quiz (the tile of all quizzes):
  // 30 px.
  smallThumbnail: "size-7.5",
  // The row of orientations along the bottom edge of a wide band (the hero
  // of the home page): 40 px on a phone, 52 px from the tablet up.
  band: "size-10 md:size-13",
  // The identity of the example result of the home page's hero: 72 px on a
  // phone, 56 px where the card it stands in is narrow (container query), so
  // that a long name keeps the room it needs, 88 px from the tablet up.
  sample: "size-18 @max-[17.5rem]:size-14 md:size-22",
  // As large as the box it is put in: the featured quizzes of the home page
  // size their orientations by the width of the picture.
  fill: "size-full",
};
