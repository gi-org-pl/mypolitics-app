// An icon of Font Awesome: its width on Font Awesome's grid, which is 512
// high, and its path.
export interface FontAwesomeIcon {
  width: number;
  path: string;
}

// An icon of the app's own, drawn on the same grid: its width and its SVG
// markup, in `currentColor`.
export interface OwnIcon {
  width: number;
  body: string;
}

// The groups the icon picker lists the icons of the set in.
export type OrientationIconGroupId =
  | "politics"
  | "economy"
  | "society"
  | "values"
  | "nature"
  | "world"
  | "culture"
  | "signs";

// What an icon of the set is called and found by: its group, and in each
// language its name first, then the words a search may match.
export interface OrientationIconTerms {
  group: OrientationIconGroupId;
  pl: readonly string[];
  en: readonly string[];
}
