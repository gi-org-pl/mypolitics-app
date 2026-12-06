// How many empty cells close the last row of a grid of `count` cells in
// `columns` columns, so that its lines run to the edge: none when the row is
// full.
export const toFillerCount = (count: number, columns: number): number =>
  (columns - (count % columns)) % columns;
