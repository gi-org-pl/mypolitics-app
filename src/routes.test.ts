// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { RouteConfigEntry } from "@react-router/dev/routes";
import { matchRoutes, type RouteObject } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PRERENDER_PATHS } from "@/constants/seo";
import { loadListedQuizSlugs } from "@/utils/seo/loadListedQuizSlugs";

vi.mock("@/utils/seo/loadListedQuizSlugs");

const APP_DIRECTORY = resolve(import.meta.dirname);

const readRoutes = async (slugs: string[]): Promise<RouteConfigEntry[]> => {
  vi.mocked(loadListedQuizSlugs).mockResolvedValue(slugs);
  vi.resetModules();

  return (await import("./routes")).default;
};

const flatten = (routes: RouteConfigEntry[]): RouteConfigEntry[] =>
  routes.flatMap((route) => [route, ...flatten(route.children ?? [])]);

const hasLoader = ({ file }: RouteConfigEntry) =>
  /^export (const|(async )?function) loader\b/m.test(
    readFileSync(resolve(APP_DIRECTORY, file), "utf8"),
  );

// React Router stops a build whose route has a `loader` and none of the
// prerendered addresses.
const getLoadersWithoutAddress = (
  routes: RouteConfigEntry[],
  paths: readonly string[],
) => {
  const reached = new Set(
    paths.flatMap((path) =>
      (matchRoutes(routes as RouteObject[], path) ?? []).map(
        ({ route }) => (route as RouteConfigEntry).file,
      ),
    ),
  );

  return flatten(routes)
    .filter((route) => hasLoader(route) && !reached.has(route.file))
    .map(({ file }) => file);
};

describe("the routes of the app", () => {
  beforeEach(() => {
    globalThis.__reactRouterAppDirectory = APP_DIRECTORY;
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a build with no quiz in the list", () => {
    it("has an address to prerender for every route with a loader", async () => {
      const routes = await readRoutes([]);

      expect(flatten(routes).filter(hasLoader).length).toBeGreaterThan(5);
      expect(getLoadersWithoutAddress(routes, PRERENDER_PATHS)).toEqual([]);
    });
  });

  describe("given a build with quizzes in the list", () => {
    it("has the share image of a quiz too", async () => {
      const routes = await readRoutes(["woda"]);
      const files = flatten(routes).map(({ file }) => file);

      expect(files.some((file) => file.includes("share"))).toBe(true);
      expect(
        getLoadersWithoutAddress(routes, [
          ...PRERENDER_PATHS,
          "/quizzes/woda/share.png",
        ]),
      ).toEqual([]);
    });
  });
});
