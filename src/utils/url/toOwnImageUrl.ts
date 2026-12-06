import { IMAGE_STORES, OWN_IMAGE_ORIGIN } from "@/constants/image";

// The address the app loads an image of a quiz from: an image of one of the
// stores of `IMAGE_STORES` is read from the app's own image host, at the same
// object key, so the visitor's browser never asks the store's company for
// it. The query and the fragment are left out: the stores ignore them, and
// quizzes add them only to bypass old caches. Any other address - an image of
// another site, a file of the app, nothing - is returned as it came.
export const toOwnImageUrl = (address?: string): string | undefined => {
  if (address === undefined) return undefined;

  let url: URL;

  try {
    url = new URL(address.trim());
  } catch {
    return address;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return address;

  const store = IMAGE_STORES.find(
    ({ host, pathPrefix }) =>
      url.hostname === host && url.pathname.startsWith(pathPrefix),
  );
  const key = store ? url.pathname.slice(store.pathPrefix.length) : "";

  return key === "" ? address : `${OWN_IMAGE_ORIGIN}/${key}`;
};
