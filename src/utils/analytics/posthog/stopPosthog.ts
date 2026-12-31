import { POSTHOG_STORAGE_PATTERN } from "@/constants/posthog";
import { safely } from "@/utils/function/safely";

import { posthogClient } from "./posthogClient";

const clearStorage = (getStorage: () => Storage): void =>
  safely(() => {
    const storage = getStorage();

    for (const key of Object.keys(storage)) {
      if (POSTHOG_STORAGE_PATTERN.test(key)) storage.removeItem(key);
    }
  }, undefined);

// Stops PostHog when the consent is refused or withdrawn, and removes what it
// kept in the browser, also from an earlier visit. A client that is not loaded
// sends nothing at all, so a request waiting to be tried again is lost too.
export const stopPosthog = (): void => {
  const client = posthogClient.current;

  if (client) {
    client.opt_out_capturing();
    client.__loaded = false;
    posthogClient.current = undefined;
  }

  clearStorage(() => window.localStorage);
  clearStorage(() => window.sessionStorage);
};
