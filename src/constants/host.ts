import { HERO_ADDRESS } from "./redirects";

// The host of the built site in production, `src/worker.ts`: a small worker
// in front of the files of the build. This file is part of it, so it imports
// nothing that needs the build of the app (translations, `import.meta.env`).

// The one address of the site, and the names that lead to it. At any other
// name - the preview of a deployment - the worker keeps the visitor where they
// are and asks search engines to stay away.
export const PRODUCTION_ORIGIN = "https://mypolitics.pl";
export const PRODUCTION_HOSTNAMES: readonly string[] = [
  "mypolitics.pl",
  "www.mypolitics.pl",
];

// A result: it has no file, it is answered with the shell of the app, and
// search engines may index it.
export const RESULT_ADDRESS = /^\/results\/[^/]+$/i;

// The page of a quiz. The quizzes with a file of their own are answered from
// it; for the others the API is asked whether there is such a quiz.
export const QUIZ_ADDRESS = /^\/quizzes\/([^/]+)$/i;

// The pages of the app that have no file and are not for search engines:
// questionnaires, the account, the editor, the moderation panel, and the
// address that leads to the quiz in the hero, which only the app knows. A
// page added to `src/pages` without being prerendered has to be named here,
// or the host answers it with 404; a test compares the two.
export const SHELL_ADDRESSES: readonly RegExp[] = [
  /^\/surveys\/[^/]+(?:\/[^/]+)?$/i,
  /^\/(?:account|login|editor|admin)$/i,
  /^\/editor\/[^/]+(?:\/try)?$/i,
  /^\/admin\/(?:quizzes|accounts)(?:\/[^/]+)?$/i,
  new RegExp(`^/quizzes/${HERO_ADDRESS}$`, "i"),
];

// How long the API may take to say whether a quiz exists, before the page is
// served without knowing it.
export const QUIZ_LOOKUP_TIMEOUT_MS = 2000;

// How long a browser may keep a redirect. Without it a permanent one is kept
// for good, and it would lead to a missing page if the site ever went back to
// the old product, which does not have the new addresses.
export const REDIRECT_CACHE_CONTROL = "public, max-age=3600";

// What a page may load, by the hosts the app uses: the API, the hosts of the
// quiz pictures, the captcha of the registration and, once a visitor allows
// it, Google Tag Manager with Google Analytics. The prerendered pages carry
// inline scripts and styles.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://assets.mypolitics.pl https://files.mypolitics.pl https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://api.mypolitics.pl https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

// The headers of every answer of the worker. The policy only reports for now:
// a browser writes what it would have blocked to its console and blocks
// nothing. Only the rule about who may frame the site is in force.
export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": "frame-ancestors 'self'",
  "Content-Security-Policy-Report-Only": CONTENT_SECURITY_POLICY,
};
