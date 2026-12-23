const stop = (event: Event) => event.stopPropagation();

// Called when a press ends: the click it may still bring reaches nothing on
// the page. A browser sends that click in the task of the release, so the
// next press is not touched.
export const skipPressClick = (): void => {
  window.addEventListener("click", stop, true);
  setTimeout(() => window.removeEventListener("click", stop, true));
};
