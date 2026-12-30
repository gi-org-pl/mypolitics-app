import type { RouteConfig } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

import { loadListedQuizSlugs } from "./utils/seo/loadListedQuizSlugs";

const SHARE_IMAGE_ROUTE = "**/quizzes.$quizSlug_.share*";

const readRoutes = async () => {
  const slugs = await loadListedQuizSlugs();

  // React Router stops a build that prerenders no address of a route with a
  // `loader`, so the share image is no route of a build with no quiz to draw.
  return flatRoutes({
    rootDirectory: "pages",
    ignoredRouteFiles: [
      "**/*.test.{ts,tsx}",
      "**/*.spec.{ts,tsx}",
      ...(slugs.length === 0 ? [SHARE_IMAGE_ROUTE] : []),
    ],
  });
};

export default readRoutes() satisfies RouteConfig;
