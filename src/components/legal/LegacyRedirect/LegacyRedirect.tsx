import { Navigate, useLocation } from "react-router";

import { PATHS } from "@/constants/paths";
import { getLegacyRedirectTarget } from "@/utils/redirects/getLegacyRedirectTarget";

// Sends a visitor from a legacy address to the page that replaced it
// (`LEGACY_REDIRECTS`), replacing the visit, so going back does not land on
// the old address. This is the app's fallback while the host cannot answer
// with a permanent redirect itself (#282); search engines only follow the
// host's. The address counts with a trailing slash or in other letter case,
// as the router matches it. An address the map does not know leads home.
export const LegacyRedirect = () => {
  const { pathname } = useLocation();
  const target = getLegacyRedirectTarget(pathname) ?? PATHS.home;

  return <Navigate to={target} replace />;
};
