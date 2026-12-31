import { POSTHOG_STORAGE_PATTERN } from "@/constants/posthog";

import { posthogClient } from "./posthogClient";

// Written without `safely`: sharing it with this lazy file would put it, for
// every visitor, in one more file of the first load.
const clearStorage = (getStorage: () => Storage): void => {
  try {
    const storage = getStorage();

    for (const key of Object.keys(storage)) {
      if (POSTHOG_STORAGE_PATTERN.test(key)) storage.removeItem(key);
    }
  } catch {
    // A browser that blocks its storage has nothing to clear.
  }
};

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
