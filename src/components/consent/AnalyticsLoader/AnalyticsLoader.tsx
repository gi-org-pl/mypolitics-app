import { GTM_ID, POSTHOG_KEY } from "@/constants/analytics";

import type { AnalyticsLoaderProps } from "./AnalyticsLoader.types";
import { useAnalyticsLoader } from "./utils/useAnalyticsLoader";
import { useAnalyticsPageView } from "./utils/useAnalyticsPageView";
import { usePosthogLoader } from "./utils/usePosthogLoader";

// Loads analytics when the person allows it and withdraws it when they take
// the consent back, and reports the pages on screen while it runs: Google's
// through the container, and PostHog, each by its own consent. It draws
// nothing. A build without a container and a project loads nothing.
export const AnalyticsLoader = ({
  gtmId = GTM_ID,
  posthogKey = POSTHOG_KEY,
}: AnalyticsLoaderProps) => {
  useAnalyticsLoader(gtmId);
  useAnalyticsPageView(gtmId);
  usePosthogLoader(posthogKey);

  return null;
};
