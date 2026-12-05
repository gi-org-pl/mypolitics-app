// A ref that scrolls the element into view once it is in the page, only as
// far as needed to show it. Browsers without the method are left alone.
export const scrollIntoView = (element: HTMLElement | null): void => {
  element?.scrollIntoView?.({ block: "nearest" });
};
