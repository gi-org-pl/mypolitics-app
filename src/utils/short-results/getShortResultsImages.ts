import type { Orientation } from "@/types/orientation";
import type { HeaderResult } from "@/types/results";
import type { ShortResults } from "@/types/short-results";

type ImageSource = Pick<
  Orientation | HeaderResult,
  "imageUrl" | "avatar" | "color"
>;

// Everybody the card may draw a mark of.
export const getShortResultsImages = ({
  identity,
  position,
  axes,
  matches,
  traits,
}: ShortResults): ImageSource[] =>
  [
    identity?.result,
    ...(position ? [position.horizontal, position.vertical] : []).flatMap(
      ({ start, end }) => [start.orientation, end.orientation],
    ),
    ...axes.flatMap(({ start, end, lead }) => [
      start.orientation,
      end?.orientation,
      lead,
    ]),
    ...matches.map(({ orientation }) => orientation),
    ...traits,
  ].filter((source) => !!source);
