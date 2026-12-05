import { LEGACY_REDIRECTS } from "@/constants/redirects";

// The page that replaced a legacy address, or nothing for an address the map
// does not know. The address is compared the way the router matched it:
// without trailing slashes and regardless of letter case, so `/rules/` and
// `/RULES` reach the terms like `/rules`.
export const getLegacyRedirectTarget = (pathname: string) => {
  const path = pathname.replace(/\/+$/, "").toLowerCase();

  return LEGACY_REDIRECTS.find((redirect) => redirect.from === path)?.to;
};
