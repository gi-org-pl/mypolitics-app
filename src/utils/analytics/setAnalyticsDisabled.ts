import { GOOGLE_TAG_ID_PATTERN } from "@/constants/analytics";

// The events of the app still waiting on the queue. The start of Google Tag
// Manager and the commands, which have no event name, are not among them.
const isWaitingEvent = (entry: unknown): boolean =>
  typeof entry === "object" &&
  entry !== null &&
  "event" in entry &&
  entry.event !== "gtm.js";

// Switches Google Analytics off or on for the page it runs on, with Google's
// own `ga-disable-<id>` switch. Denied storage in Consent Mode is not enough:
// a tag already on the page goes on sending page views and scrolling, only
// without cookies. The tags are found by the scripts Google Tag Manager added
// for them. Before it has run there are none, so what was queued for it is
// dropped instead.
export const setAnalyticsDisabled = (isDisabled: boolean): void => {
  for (const { src } of document.scripts) {
    const id = GOOGLE_TAG_ID_PATTERN.exec(src)?.[1];

    if (id) Object.assign(window, { [`ga-disable-${id}`]: isDisabled });
  }

  if (isDisabled && !("google_tag_manager" in window) && window.dataLayer) {
    window.dataLayer = window.dataLayer.filter(
      (entry) => !isWaitingEvent(entry),
    );
  }
};
