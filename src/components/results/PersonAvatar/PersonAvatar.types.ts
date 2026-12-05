import type { DrawnPerson } from "@/types/comparison";

// small: one of a group, regular: one of two.
export type PersonAvatarSize = "small" | "regular";

export interface PersonAvatarProps {
  person: Pick<DrawnPerson, "kind" | "name" | "color" | "imageUrl">;
  size?: PersonAvatarSize;
}
