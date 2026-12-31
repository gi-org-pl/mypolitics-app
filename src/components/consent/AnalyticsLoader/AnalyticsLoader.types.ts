export interface AnalyticsLoaderProps {
  // The container to load; the one of the build by default.
  gtmId?: string;
  // The PostHog project to report to; the one of the build by default.
  posthogKey?: string;
}
