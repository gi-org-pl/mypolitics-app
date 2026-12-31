import type { PostHog } from "posthog-js/dist/module.slim.no-external";

// The client that runs on the page; nothing before the consent and after it is
// withdrawn. It is apart from the library, so stopping does not load it.
export const posthogClient: { current?: PostHog } = {};
