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
