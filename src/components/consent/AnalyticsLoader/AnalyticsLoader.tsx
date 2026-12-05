import { GTM_ID } from "@/constants/analytics";

import type { AnalyticsLoaderProps } from "./AnalyticsLoader.types";
import { useAnalyticsLoader } from "./utils/useAnalyticsLoader";

// Loads analytics when the person allows it and withdraws it when they take
// the consent back. It draws nothing. A build without a container loads
// nothing.
export const AnalyticsLoader = ({ gtmId = GTM_ID }: AnalyticsLoaderProps) => {
  useAnalyticsLoader(gtmId);

  return null;
};
