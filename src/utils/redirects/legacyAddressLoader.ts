import { redirect } from "react-router";

import { getLegacyRedirect } from "./getLegacyRedirect";

// The client loader of the routes a legacy quiz address can reach: it sends
// the visit to the quiz landing page, replacing it, before the route
// renders. The host cannot answer with a permanent redirect yet (#282), so
// this is the app's own fallback, like `LegacyRedirect`.
export const legacyAddressLoader = ({ request }: { request: Request }) => {
  const { pathname, search } = new URL(request.url);
  const target = getLegacyRedirect(pathname, search);

  if (target !== undefined) throw redirect(target);

  return null;
};
