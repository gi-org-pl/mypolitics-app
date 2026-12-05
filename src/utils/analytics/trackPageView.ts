import { gtag } from "./gtag";
import { toAnalyticsLocation } from "./toAnalyticsLocation";

// Tells Google Tag Manager which page is on screen, as analytics may see it
// (`toAnalyticsLocation`): the address every later hit of the page reports,
// and a `virtual_page_view` event the container counts the view by. The app
// changes pages without loading, so the container cannot read them itself
// without seeing the identifier of a result.
export const trackPageView = (href: string): void => {
  if (!window.dataLayer) return;

  const pageLocation = toAnalyticsLocation(href);

  gtag("set", { page_location: pageLocation });
  window.dataLayer.push({
    event: "virtual_page_view",
    page_location: pageLocation,
  });
};
