// How an item slides to its place while the list makes room for a dragged
// one, and after a move: the app's 300 ms, eased in and out.
export const SORTABLE_TRANSITION = {
  duration: 300,
  easing: "ease-in-out",
} as const;
