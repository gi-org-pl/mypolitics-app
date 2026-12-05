import type { PersonAvatarSize } from "./PersonAvatar.types";

// The disc: 40 px in a group, 48 px for one of two.
export const PERSON_AVATAR_SIZE_CLASS_NAMES: Record<PersonAvatarSize, string> =
  {
    small: "size-10",
    regular: "size-12",
  };

// The person glyph on the disc, two fifths of its size.
export const PERSON_GLYPH_SIZE_CLASS_NAMES: Record<PersonAvatarSize, string> = {
  small: "size-4",
  regular: "size-5",
};
