import type { ScreenshotRequest, Viewport } from "./request.ts";

// The list of pictures a run takes: every story and route of the request at
// every viewport, each with the address it is opened at and its file name.

export type ShotKind = "story" | "route";

// Which stand-in for the API a route is opened with (the mocks of the e2e
// suite), so that a picture only ever shows test data.
export type ShotApi = "none" | "survey" | "results";

export interface Shot {
  kind: ShotKind;
  target: string; // the story id or the path
  viewport: Viewport;
  url: string;
  fileName: string;
  api: ShotApi;
}

export interface ScreenshotPlan {
  takenOn: string; // the commit the pictures are taken on
  source: "request" | "changed-files";
  viewports: Viewport[];
  shots: Shot[];
}

// The parts of Storybook's index.json that are read here.
export interface StoryIndex {
  entries: Record<string, { id: string; type: string; importPath: string }>;
}

// Not the ports of `yarn storybook` (6006) or of the e2e preview (4173), so a
// run never meets a server that is already there.
export const STORYBOOK_PORT = 6106;
export const APP_PORT = 4180;
export const STORYBOOK_ORIGIN = `http://127.0.0.1:${STORYBOOK_PORT}`;
export const APP_ORIGIN = `http://127.0.0.1:${APP_PORT}`;

export const MAX_SHOTS = 150;

const getDirectory = (file: string): string =>
  file.slice(0, file.lastIndexOf("/") + 1);

// The stories of a change: those of a changed story file, and those that sit
// in the folder of a changed source file, so a fix of a component brings its
// stories along even when the stories themselves did not change.
export const findChangedStories = (
  index: StoryIndex,
  changedFiles: string[],
): string[] => {
  const files = new Set(changedFiles);
  const directories = new Set(
    changedFiles
      .filter((file) => file.startsWith("src/") && !/\.test\.tsx?$/.test(file))
      .map(getDirectory),
  );

  return Object.values(index.entries)
    .filter((entry) => entry.type === "story")
    .filter((entry) => {
      const file = entry.importPath.replace(/^\.\//, "");

      return files.has(file) || directories.has(getDirectory(file));
    })
    .map((entry) => entry.id);
};

const toSlug = (route: string): string =>
  route.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "home";

// One base name per route; two paths that make the same name are told apart
// by a number.
const getRouteNames = (routes: string[]): Map<string, string> => {
  const names = new Map<string, string>();
  const used = new Set<string>();

  for (const route of routes) {
    const slug = `route-${toSlug(route)}`;
    let name = slug;

    for (let count = 2; used.has(name); count++) name = `${slug}-${count}`;

    used.add(name);
    names.set(route, name);
  }

  return names;
};

export const getRouteApi = (route: string): ShotApi =>
  route.startsWith("/results/") ? "results" : "survey";

export const createPlan = (
  request: ScreenshotRequest,
  takenOn: string,
  index: StoryIndex | null,
): ScreenshotPlan => {
  const stories = request.changedFiles
    ? findChangedStories(index ?? { entries: {} }, request.changedFiles)
    : request.stories;

  if (index && !request.changedFiles) {
    const known = new Set(Object.keys(index.entries));
    const unknown = stories.filter((id) => !known.has(id));

    if (unknown.length > 0) {
      throw new Error(`Storybook has no story ${unknown.join(", ")}.`);
    }
  }

  const routeNames = getRouteNames(request.routes);
  const shots = request.viewports.flatMap((viewport) => {
    const size = `${viewport.width}x${viewport.height}`;

    return [
      ...stories.map(
        (id): Shot => ({
          kind: "story",
          target: id,
          viewport,
          url: `${STORYBOOK_ORIGIN}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`,
          fileName: `story-${id}-${size}.png`,
          api: "none",
        }),
      ),
      ...request.routes.map(
        (route): Shot => ({
          kind: "route",
          target: route,
          viewport,
          url: `${APP_ORIGIN}${route}`,
          fileName: `${routeNames.get(route)}-${size}.png`,
          api: getRouteApi(route),
        }),
      ),
    ];
  });

  if (shots.length > MAX_SHOTS) {
    throw new Error(
      `${shots.length} pictures asked for, at most ${MAX_SHOTS}: name fewer stories, routes or viewports.`,
    );
  }

  return {
    takenOn,
    source: request.changedFiles ? "changed-files" : "request",
    viewports: request.viewports,
    shots,
  };
};
