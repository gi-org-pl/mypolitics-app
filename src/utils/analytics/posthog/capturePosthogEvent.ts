import type { PosthogEventName, PosthogEventParams } from "@/types/analytics";

import { startPosthog } from "./startPosthog";

// Hands an event to PostHog, which starts with the first one. Only
// `sendPosthogEvent` calls it, once the person allows it. An event leaves at
// once, so none is on its way when the consent is withdrawn.
export const capturePosthogEvent = (
  key: string,
  name: PosthogEventName,
  params: PosthogEventParams,
): void => {
  startPosthog(key).capture(name, params, { send_instantly: true });
};
