// How the view on screen came, as the stylesheet moves it in: on the way
// forward along the path of a taker, back along it (the browser's back, also a
// link to a view that comes earlier on the path), revealed as the result of a
// questionnaire just handed in, or not moved at all - motion is reduced or
// stopped.
export type PageTransitionKind = "forward" | "back" | "reveal" | "off";

// A view the app has been on: its address and its place in the history of
// the tab (React Router's `idx`), when the history says it.
export interface PageTransitionEntry {
  pathname: string;
  index?: number;
}

// The addresses between which a view gives way to another: the one on screen
// and the one coming. Going back in the browser can give them the other way
// round, so a part that needs the direction reads `PageTransitionKind`.
export interface PageTransitionPaths {
  current: string;
  next: string;
}
