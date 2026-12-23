import { matchPath } from "react-router";

import { PATHS } from "@/constants/paths";

// Where the sign-in page sends a person once they are in: the next address
// it was given, if that is a path inside the app, and the home page
// otherwise. Nothing that leaves the app - another site, "//host", a scheme
// - nothing that is not an address, and not the sign-in page itself.
export const toSafeNextPath = (next: string | null): string => {
  if (
    !next?.startsWith("/") ||
    next.startsWith("//") ||
    next.startsWith("/\\")
  ) {
    return PATHS.home;
  }

  let url: URL;

  try {
    url = new URL(next, "https://app.invalid");
  } catch {
    return PATHS.home;
  }

  if (
    url.origin !== "https://app.invalid" ||
    url.pathname.startsWith("//") ||
    matchPath(PATHS.signIn(), url.pathname) !== null
  ) {
    return PATHS.home;
  }

  return `${url.pathname}${url.search}${url.hash}`;
};
