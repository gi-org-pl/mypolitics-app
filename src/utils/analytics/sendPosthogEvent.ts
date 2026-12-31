import { POSTHOG_KEY } from "@/constants/analytics";
import type { PosthogEventName, PosthogEventParams } from "@/types/analytics";

import { hasPosthogConsent } from "./hasPosthogConsent";

// Sends an event to PostHog when the build has its project and the person
// allows it. Only then is the library loaded, once, in a file of its own; a
// load that fails loses the event and nothing else.
export const sendPosthogEvent = (
  name: PosthogEventName,
  params: PosthogEventParams = {},
  key: string | undefined = POSTHOG_KEY,
): void => {
  if (!key || !hasPosthogConsent()) return;

  import("./posthog/capturePosthogEvent")
    .then(({ capturePosthogEvent }) => capturePosthogEvent(key, name, params))
    .catch(() => {});
};
