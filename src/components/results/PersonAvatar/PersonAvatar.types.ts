import type { DrawnPerson } from "@/types/comparison";

// tiny: 20 px and marker: 28 px, on a bar or a map; list: 24 px beside a
// name in a list; name: 32 px beside the name of a side; small: 40 px, one of
// a group in the summary; regular: 48 px, one of two in the summary.
export type PersonAvatarSize =
  | "tiny"
  | "list"
  | "marker"
  | "name"
  | "small"
  | "regular";

export interface PersonAvatarProps {
  person: Pick<DrawnPerson, "kind" | "name" | "color" | "imageUrl" | "avatar">;
  size?: PersonAvatarSize;
}
