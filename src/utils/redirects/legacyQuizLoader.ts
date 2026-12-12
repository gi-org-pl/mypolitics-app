import { redirect } from "react-router";

import { getLegacyQuizRedirect } from "./getLegacyQuizRedirect";

// The client loader of the routes a legacy quiz address can reach: it sends
// the visit to the quiz landing page, replacing it, before the route
// renders. The host cannot answer with a permanent redirect yet (#282), so
// this is the app's own fallback, like `LegacyRedirect`.
export const legacyQuizLoader = ({ request }: { request: Request }) => {
  const target = getLegacyQuizRedirect(new URL(request.url).pathname);

  if (target !== undefined) throw redirect(target);

  return null;
};
