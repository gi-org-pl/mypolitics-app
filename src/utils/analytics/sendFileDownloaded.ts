import { sendPosthogEvent } from "./sendPosthogEvent";
import { toAnalyticsLocation } from "./toAnalyticsLocation";

// Tells PostHog that a file was downloaded and from which page: the
// identifier of a material, or the kind of a file the person made, never its
// name or what is in it.
export const sendFileDownloaded = (file: string): void =>
  sendPosthogEvent("file_downloaded", {
    file,
    page_location: toAnalyticsLocation(window.location.href),
  });
