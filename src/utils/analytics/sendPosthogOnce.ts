import type { PosthogEventName, PosthogEventParams } from "@/types/analytics";

import { hasPosthogConsent } from "./hasPosthogConsent";
import { sendPosthogEvent } from "./sendPosthogEvent";

const sent = new Set<string>();

// Sends an event to PostHog the first time it happens in a scope - a session,
// a draft, a list - and not again until the page is loaded anew. One that
// happens without the consent does not count. The scope only tells one from
// another in the memory of the page; it is not sent.
export const sendPosthogOnce = (
  scope: string,
  name: PosthogEventName,
  params: PosthogEventParams = {},
): void => {
  const key = JSON.stringify([scope, name, params]);

  if (sent.has(key) || !hasPosthogConsent()) return;

  sent.add(key);
  sendPosthogEvent(name, params);
};
