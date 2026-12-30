import { toGtmId } from "@/utils/analytics/toGtmId";

// The Google Tag Manager container of the build, from `VITE_GTM_ID`. Unset,
// or not a container identifier, means no analytics at all: nothing is
// loaded whatever the person chose.
export const GTM_ID: string | undefined = toGtmId(import.meta.env.VITE_GTM_ID);

// The element that loads Google Tag Manager, so it is added once.
export const GTM_SCRIPT_ID = "mypolitics-gtm";

// The kinds of tags and variables Google Tag Manager may not run on the site,
// whatever its container holds: everything that is not Google's own. Such a
// script can read the address of a result as it is, and need not follow Consent
// Mode. The names are Google's ("Restrict tag deployment").
export const GTM_BLOCKLIST: string[] = [
  "customScripts",
  "customPixels",
  "nonGoogleScripts",
  "nonGooglePixels",
  "nonGoogleIframes",
  "sandboxedScripts",
];

// The cookies of Google Analytics, removed when "Google Analytics 4" is
// refused.
export const ANALYTICS_COOKIE_PATTERN = /^(_ga($|_)|_gid$|_gat)/;

// The first-party cookies of Google's advertising (the conversion linker:
// `_gcl_au`, `_gcl_aw`, `_gcl_dc`, `_gac_*`), removed when "Ads by Google"
// is refused. Its cookies on Google's own domains cannot be reached from the
// page.
export const AD_COOKIE_PATTERN = /^(_gcl_|_gac_)/;
