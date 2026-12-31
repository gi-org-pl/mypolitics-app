import { POSTHOG_KEY } from "@/constants/analytics";
import type { PosthogEventName, PosthogEventParams } from "@/types/analytics";
import { safely } from "@/utils/function/safely";

import { hasPosthogConsent } from "./hasPosthogConsent";

type Capture =
  typeof import("./posthog/capturePosthogEvent")["capturePosthogEvent"];

let capture: Capture | undefined;

// Sends an event to PostHog when the build has its project and the person
// allows it. Only then is the library loaded, once, in a file of its own; a
// load that fails loses the event and nothing else. The consent is checked
// again after the load: it may have been withdrawn meanwhile. Once loaded, an
// event leaves within the call, so one sent as the page closes is not lost.
export const sendPosthogEvent = (
  name: PosthogEventName,
  params: PosthogEventParams = {},
  key: string | undefined = POSTHOG_KEY,
): void => {
  if (!key || !hasPosthogConsent()) return;

  if (capture) {
    const send = capture;

    safely(() => send(key, name, params), undefined);
    return;
  }

  import("./posthog/capturePosthogEvent")
    .then(({ capturePosthogEvent }) => {
      capture = capturePosthogEvent;
      if (hasPosthogConsent()) capture(key, name, params);
    })
    .catch(() => {});
};
