// Leaves the app for another address, as a link would: the page unloads and
// the browser loads that address.
export const goToUrl = (url: string): void => {
  globalThis.location.assign(url);
};
