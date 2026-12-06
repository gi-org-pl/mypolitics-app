import type {
  AnalyticsEventName,
  AnalyticsEventParams,
} from "@/types/analytics";

// Sends an event to Google Tag Manager, when it runs on the page. Only the
// parameters an event may carry are passed on, whatever the caller hands
// in. Call it through `useTrackEvent`, which checks the consent first.
export const trackEvent = (
  name: AnalyticsEventName,
  params: AnalyticsEventParams = {},
): void => {
  window.dataLayer?.push({
    event: name,
    ...(params.quiz === undefined ? {} : { quiz: params.quiz }),
    ...(params.method === undefined ? {} : { method: params.method }),
  });
};
