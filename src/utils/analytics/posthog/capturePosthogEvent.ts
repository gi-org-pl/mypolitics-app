import type { PosthogEventName, PosthogEventParams } from "@/types/analytics";

import { hasPosthogConsent } from "../hasPosthogConsent";
import { startPosthog } from "./startPosthog";
import { stopPosthog } from "./stopPosthog";

// Hands an event to PostHog, which starts with the first one. The consent is
// checked again: it may have been withdrawn while the library was loading. An
// event leaves at once, so none is on its way when the consent is withdrawn.
export const capturePosthogEvent = (
  key: string,
  name: PosthogEventName,
  params: PosthogEventParams,
): void => {
  if (!hasPosthogConsent()) {
    stopPosthog();
    return;
  }

  startPosthog(key).capture(name, params, { send_instantly: true });
};
