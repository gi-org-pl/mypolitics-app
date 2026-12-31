import { toGtmId } from "@/utils/analytics/toGtmId";
import { toPosthogKey } from "@/utils/analytics/toPosthogKey";

// The Google Tag Manager container of the build, from `VITE_GTM_ID`. Unset,
// or not a container identifier, means no analytics at all: nothing is
// loaded whatever the person chose.
export const GTM_ID: string | undefined = toGtmId(import.meta.env.VITE_GTM_ID);

// The PostHog project of the build, from `VITE_POSTHOG_KEY`. Unset, or not a
// project key, means PostHog is never loaded, whatever the person chose. What
// is needed only while it runs is in `posthog.ts`, out of the first download.
export const POSTHOG_KEY: string | undefined = toPosthogKey(
  import.meta.env.VITE_POSTHOG_KEY,
);

// The element that loads Google Tag Manager, so it is added once.
export const GTM_SCRIPT_ID = "mypolitics-gtm";

// The identifier of a Google Analytics tag in the address of the script Google
// Tag Manager loads for it.
export const GOOGLE_TAG_ID_PATTERN = /\/gtag\/js\?(?:.*&)?id=(G-[A-Z0-9]+)/;

// The kinds of tags and variables Google Tag Manager may not run on the site,
// though its container holds them. Everything that is not Google's own: such a
// script can read the address of a result as it is, and need not follow Consent
// Mode. And Google's Conversion Linker (`gclidw`): it sends the address of the
// page as the browser has it, not the `page_location` the app sets. The names
// are Google's ("Restrict tag deployment").
export const GTM_BLOCKLIST: string[] = [
  "customScripts",
  "customPixels",
  "nonGoogleScripts",
  "nonGooglePixels",
  "nonGoogleIframes",
  "sandboxedScripts",
  "gclidw",
];

// The cookies of Google Analytics, removed when "Google Analytics 4" is
// refused.
export const ANALYTICS_COOKIE_PATTERN = /^(_ga($|_)|_gid$|_gat)/;

// The first-party cookies of Google's advertising (the conversion linker:
// `_gcl_au`, `_gcl_aw`, `_gcl_dc`, `_gac_*`), removed when "Ads by Google"
// is refused. Its cookies on Google's own domains cannot be reached from the
// page.
export const AD_COOKIE_PATTERN = /^(_gcl_|_gac_)/;
