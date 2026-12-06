import type { PersonAvatarSize } from "./PersonAvatar.types";

// The disc, from 20 px on a bar to 48 px for one of two in the summary.
export const PERSON_AVATAR_SIZE_CLASS_NAMES: Record<PersonAvatarSize, string> =
  {
    tiny: "size-5",
    list: "size-6",
    marker: "size-7",
    name: "size-8",
    small: "size-10",
    regular: "size-12",
  };

// The person glyph on the disc, about two fifths of its size.
export const PERSON_GLYPH_SIZE_CLASS_NAMES: Record<PersonAvatarSize, string> = {
  tiny: "size-2",
  list: "size-2.5",
  marker: "size-3",
  name: "size-3.5",
  small: "size-4",
  regular: "size-5",
};
