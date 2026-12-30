// Whether the person has zoomed in with two fingers, and moves the page about
// with one.
export const isPageZoomed = (): boolean =>
  (window.visualViewport?.scale ?? 1) > 1.01;
