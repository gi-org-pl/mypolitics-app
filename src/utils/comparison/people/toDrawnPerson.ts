import {
  ComparisonMode,
  type DrawnPerson,
  type OtherSide,
  PersonKind,
} from "@/types/comparison";

// The other side of a comparison as the summary draws it: a friend by the
// word they go by and their tint, an orientation by its name, colour, image
// and avatar.
export const toDrawnPerson = ({ mode, orientation }: OtherSide): DrawnPerson =>
  mode === ComparisonMode.Friend
    ? {
        id: orientation.id,
        kind: PersonKind.Friend,
        name: orientation.name ?? "",
        color: orientation.color,
      }
    : {
        id: orientation.id,
        kind: PersonKind.Orientation,
        name: orientation.name ?? "",
        color: orientation.color,
        imageUrl: orientation.imageUrl,
        avatar: orientation.avatar,
      };
