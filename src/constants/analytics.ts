import { toGtmId } from "@/utils/analytics/toGtmId";

// The Google Tag Manager container of the build, from `VITE_GTM_ID`. Unset,
// or not a container identifier, means no analytics at all: nothing is
// loaded whatever the person chose.
export const GTM_ID: string | undefined = toGtmId(import.meta.env.VITE_GTM_ID);

// The element that loads Google Tag Manager, so it is added once.
export const GTM_SCRIPT_ID = "mypolitics-gtm";

// The cookies of Google Analytics, removed when consent is withdrawn.
export const ANALYTICS_COOKIE_PATTERN = /^(_ga($|_)|_gid$|_gat)/;
