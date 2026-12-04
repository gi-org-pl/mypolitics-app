// One card of the skeleton: a module drawn as bars (an axis, a ranking) or as
// a map (the compass). A bar is named by its width class, which is different
// for every bar of a card.
export type ResultsSkeletonCardShape =
  | { id: string; kind: "bars"; bars: readonly string[] }
  | { id: string; kind: "map" };

// One column of the skeleton and its cards, from the top.
export interface ResultsSkeletonColumnShape {
  id: string;
  cards: ResultsSkeletonCardShape[];
}

export interface ResultsSkeletonCardProps {
  shape: ResultsSkeletonCardShape;
}

export interface ResultsSkeletonColumnProps {
  cards: ResultsSkeletonCardShape[];
}
