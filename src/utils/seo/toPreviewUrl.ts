// Relative import: this file is loaded with the Vite config, where the `@`
// alias is not resolved yet.
import { SPA_FALLBACK_FILE } from "../../constants/seo";
import type { PreviewRequest } from "../../types/seo";

// Where the preview server of the build looks for the page of a request, as
// a static host does: the prerendered page of the address if there is one,
// the empty shell of the app (the SPA fallback) for any other page, and
// nothing to change for a file (an address with an extension) or for a
// request that does not accept a page (the same test as Vite's own
// fallback). `isFile` says whether a path inside the built site is a file.
export const toPreviewUrl = (
  { method, url, accept }: PreviewRequest,
  isFile: (path: string) => boolean,
): string | undefined => {
  const asksForPage =
    (method === "GET" || method === "HEAD") &&
    (accept === undefined ||
      accept === "" ||
      accept.includes("text/html") ||
      accept.includes("*/*"));
  const { pathname } = new URL(url, "http://localhost");
  const lastSegment = pathname.split("/").at(-1) ?? "";

  if (!asksForPage || lastSegment.includes(".")) return undefined;

  const page = `${pathname.replace(/\/$/, "")}/index.html`;

  if (isFile(page)) return page;
  if (isFile(`/${SPA_FALLBACK_FILE}`)) return `/${SPA_FALLBACK_FILE}`;

  return undefined;
};
