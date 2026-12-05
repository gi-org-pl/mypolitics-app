import type { PersonAvatarSize } from "@/components/results/PersonAvatar/PersonAvatar.types";

// The place for one more person is as large as a person.
export const ADD_PLACE_SIZE_CLASS_NAMES: Record<PersonAvatarSize, string> = {
  small: "size-10",
  regular: "size-12",
};
