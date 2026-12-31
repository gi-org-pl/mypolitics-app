/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_RESULTS_EMAIL_URL?: string;
  // The full address of the source of answer counts, for the stats chart
  // checkpoint. Unset or blank = no source: nothing is requested.
  readonly VITE_ANSWER_COUNTS_URL?: string;
  // The Google Tag Manager container, `GTM-...`. Unset = no analytics.
  readonly VITE_GTM_ID?: string;
  // The key of the PostHog project, `phc_...`. Unset = no PostHog.
  readonly VITE_POSTHOG_KEY?: string;
  // Keeps the build out of search engines (the dev site): any value but
  // blank, "false" or "0" puts a noindex on every page, and robots.txt
  // disallows everything.
  readonly VITE_NOINDEX?: string;
  // The address of the site this build is for (canonical links, previews,
  // the sitemap). Unset or not a web address = https://mypolitics.pl.
  readonly VITE_SITE_URL?: string;
  // The fewest quizzes the API has to list for the build to go on. With it,
  // every quiz of the list gets its page, and the build fails when the API
  // gives no list or a shorter one; 0 = the list may be empty. Unset or blank
  // = no quiz has a page of its own, and a build without the API goes on.
  readonly VITE_QUIZ_LIST_MIN?: string;
  // The site key of the Cloudflare Turnstile widget of the registration (a
  // public key; the secret stays with the API). Unset or blank = no widget,
  // and the registration is sent without a captcha token.
  readonly VITE_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
