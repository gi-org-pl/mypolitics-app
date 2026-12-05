import { ANALYTICS_COOKIE_PATTERN } from "@/constants/analytics";

import { getCookieDomains } from "./getCookieDomains";

// Removes the cookies Google Analytics left, when consent is withdrawn: each
// one for the host and for every parent domain, since a cookie is removed
// only with the domain it was set for. Cookies of other sites cannot be
// reached from the page.
export const clearAnalyticsCookies = (): void => {
  const names = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0]?.trim() ?? "")
    .filter((name) => ANALYTICS_COOKIE_PATTERN.test(name));
  const domains = ["", ...getCookieDomains(window.location.hostname)];

  for (const name of names) {
    for (const domain of domains) {
      const scope = domain ? `; domain=${domain}` : "";

      // biome-ignore lint/suspicious/noDocumentCookie: removing a cookie set by Google Analytics needs the cookie of the document; the Cookie Store API is not in every browser yet.
      document.cookie = `${name}=; Max-Age=0; path=/${scope}`;
    }
  }
};
