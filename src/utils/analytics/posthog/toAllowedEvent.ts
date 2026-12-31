import type { BeforeSendFn } from "posthog-js/dist/module.slim.no-external";

import {
  POSTHOG_ACTIONS,
  POSTHOG_EVENTS,
  POSTHOG_FILES,
  POSTHOG_FILTERS,
  POSTHOG_ID_PATTERN,
  POSTHOG_LIBRARY_PROPERTIES,
  POSTHOG_QUIZ_PATTERN,
  POSTHOG_REASONS,
  POSTHOG_TABS,
  POSTHOG_WAYS,
} from "@/constants/posthog";

import { toAnalyticsLocation } from "../toAnalyticsLocation";

type Read = (value: unknown) => unknown;

const oneOf =
  (...allowed: unknown[]): Read =>
  (value) =>
    allowed.includes(value) ? value : undefined;

const trueIn = (values: Record<string, boolean>): Read =>
  oneOf(...Object.keys(values).filter((value) => values[value]));

const matching =
  (pattern: RegExp): Read =>
  (value) =>
    typeof value === "string" && pattern.test(value) ? value : undefined;

const plain: Read = (value) =>
  ["string", "number", "boolean"].includes(typeof value) ? value : undefined;

// Every property that may leave the browser, with what makes of a value the
// one that is sent; nothing means the property is left out.
const PROPERTIES: Record<string, Read> = {
  ...Object.fromEntries(POSTHOG_LIBRARY_PROPERTIES.map((key) => [key, plain])),
  distinct_id: matching(POSTHOG_ID_PATTERN),
  $session_id: matching(POSTHOG_ID_PATTERN),
  page_location: (value) =>
    toAnalyticsLocation(typeof value === "string" ? value : "") || undefined,
  quiz: matching(POSTHOG_QUIZ_PATTERN),
  method: oneOf("password", "google"),
  percent: oneOf(25, 50, 75),
  last_percent: oneOf(0, 25, 50, 75, 100),
  channel: oneOf("link"),
  setting: oneOf("checkpoints", "swipe", "saved-data"),
  value: oneOf("on", "off"),
  way: trueIn(POSTHOG_WAYS),
  choice: oneOf("joined", "declined"),
  filter: trueIn(POSTHOG_FILTERS),
  file: oneOf(...POSTHOG_FILES),
  tab: trueIn(POSTHOG_TABS),
  place: oneOf("device", "account"),
  action: trueIn(POSTHOG_ACTIONS),
  reason: trueIn(POSTHOG_REASONS),
};

// An event as it may leave the browser: one of the app's, with the properties
// of the list and nothing else, whoever added it - the app, or the library in
// a later version. An event of another name, or of a person who is known by
// anything but the random identifier of the browser, is dropped.
export const toAllowedEvent: BeforeSendFn = (captured) => {
  if (!captured || !POSTHOG_EVENTS.has(captured.event)) return null;

  const properties = Object.fromEntries(
    Object.entries(PROPERTIES)
      .map(([key, read]) => [key, read(captured.properties[key])] as const)
      .filter(([, value]) => value !== undefined),
  );

  if (!properties.distinct_id) return null;

  return {
    uuid: captured.uuid,
    event: captured.event,
    properties,
    timestamp: captured.timestamp,
  };
};
