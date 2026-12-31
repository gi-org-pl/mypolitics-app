import {
  type PostHog,
  type PostHogConfig,
  posthog,
} from "posthog-js/dist/module.slim.no-external";

import { POSTHOG_HOST } from "@/constants/posthog";

import { posthogClient } from "./posthogClient";
import { toAllowedEvent } from "./toAllowedEvent";

// Everything the library does by itself is off: it sends the events the app
// hands it, one by one, and loads no code and no settings of its own. It keeps
// its record in the storage of this site, never in a cookie, and only while it
// may run. The last word on every event is `toAllowedEvent`.
const POSTHOG_OPTIONS: Partial<PostHogConfig> = {
  api_host: POSTHOG_HOST,
  before_send: toAllowedEvent,

  opt_out_capturing_by_default: true,
  opt_out_persistence_by_default: true,
  respect_dnt: true,
  persistence: "localStorage",
  cross_subdomain_cookie: false,
  person_profiles: "identified_only",
  request_batching: false,

  autocapture: false,
  rageclick: false,
  capture_pageview: false,
  capture_pageleave: false,
  capture_heatmaps: false,
  capture_dead_clicks: false,
  capture_performance: false,
  capture_exceptions: false,
  disable_scroll_properties: true,
  disable_session_recording: true,
  disable_surveys: true,
  disable_conversations: true,
  disable_product_tours: true,
  disable_web_experiments: true,
  disable_external_dependency_loading: true,
  advanced_disable_flags: true,

  save_referrer: false,
  save_campaign_params: false,
  disable_capture_url_hashes: true,
  internal_or_test_user_hostname: null,
};

// How many clients the page has had. A client that was stopped never runs
// again: a consent given anew starts another, under another name.
let starts = 0;

// Starts PostHog, or answers with the client that runs already. Call it only
// with the consent of the person.
export const startPosthog = (key: string): PostHog => {
  if (posthogClient.current) return posthogClient.current;

  starts += 1;
  const client = posthog.init(key, { ...POSTHOG_OPTIONS }, `app-${starts}`);

  client.opt_in_capturing({ captureEventName: false });
  posthogClient.current = client;

  return client;
};
