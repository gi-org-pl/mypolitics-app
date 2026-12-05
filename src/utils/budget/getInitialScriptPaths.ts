// The JavaScript files a built page loads before it can run: every module the
// HTML names - the entry, the preloaded chunks and the route modules its
// inline script imports - as paths inside the site, each once, in the order
// they first appear.
export const getInitialScriptPaths = (html: string): string[] => [
  ...new Set(
    [...html.matchAll(/["'(](\/assets\/[^"'()\s]+\.js)["')]/g)].map(
      ([, path]) => path,
    ),
  ),
];
