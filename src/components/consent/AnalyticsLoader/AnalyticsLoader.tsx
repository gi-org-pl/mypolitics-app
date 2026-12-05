import { GTM_ID } from "@/constants/analytics";

import type { AnalyticsLoaderProps } from "./AnalyticsLoader.types";
import { useAnalyticsLoader } from "./utils/useAnalyticsLoader";
import { useAnalyticsPageView } from "./utils/useAnalyticsPageView";

// Loads analytics when the person allows it and withdraws it when they take
// the consent back, and reports the pages on screen while it runs. It draws
// nothing. A build without a container loads nothing.
export const AnalyticsLoader = ({ gtmId = GTM_ID }: AnalyticsLoaderProps) => {
  useAnalyticsLoader(gtmId);
  useAnalyticsPageView(gtmId);

  return null;
};
