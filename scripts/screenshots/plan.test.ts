import { describe, expect, it } from "vitest";

import {
  APP_ORIGIN,
  createPlan,
  findChangedStories,
  getRouteApi,
  STORYBOOK_ORIGIN,
  type StoryIndex,
} from "./plan.ts";
import type { ScreenshotRequest } from "./request.ts";

const COMMIT = "0123456789abcdef0123456789abcdef01234567";
const phone = { width: 360, height: 800 };
const desktop = { width: 1440, height: 900 };

const index: StoryIndex = {
  entries: {
    "home-hero--default": {
      id: "home-hero--default",
      type: "story",
      importPath: "./src/components/home/Hero/Hero.stories.tsx",
    },
    "home-hero--docs": {
      id: "home-hero--docs",
      type: "docs",
      importPath: "./src/components/home/Hero/Hero.stories.tsx",
    },
    "home-hero-title--default": {
      id: "home-hero-title--default",
      type: "story",
      importPath: "./src/components/home/Hero/HeroTitle/HeroTitle.stories.tsx",
    },
    "shared-button--primary": {
      id: "shared-button--primary",
      type: "story",
      importPath: "./src/components/shared/Button/Button.stories.tsx",
    },
  },
};

const request = (fields: Partial<ScreenshotRequest>): ScreenshotRequest => ({
  stories: [],
  routes: [],
  viewports: [phone],
  changedFiles: null,
  ...fields,
});

describe("findChangedStories()", () => {
  it("finds the stories of a changed story file", () => {
    expect(
      findChangedStories(index, [
        "src/components/shared/Button/Button.stories.tsx",
      ]),
    ).toEqual(["shared-button--primary"]);
  });

  it("finds the stories in the folder of a changed source file, not in its subfolders", () => {
    expect(
      findChangedStories(index, ["src/components/home/Hero/Hero.tsx"]),
    ).toEqual(["home-hero--default"]);
  });

  it("ignores changed tests and files outside src/", () => {
    expect(
      findChangedStories(index, [
        "src/components/home/Hero/Hero.test.tsx",
        "e2e/home/home-page.spec.ts",
      ]),
    ).toEqual([]);
  });
});

describe("getRouteApi()", () => {
  it("answers a result with the results fixtures and the rest with the quiz fixtures", () => {
    expect(getRouteApi("/results/3f0c")).toBe("results");
    expect(getRouteApi("/quizzes/mypolitics")).toBe("survey");
    expect(getRouteApi("/")).toBe("survey");
  });
});

describe("createPlan()", () => {
  describe("given named stories and routes", () => {
    const plan = createPlan(
      request({
        stories: ["shared-button--primary"],
        routes: ["/", "/results/3f0c?a=1"],
        viewports: [phone, desktop],
      }),
      COMMIT,
      index,
    );

    it("takes every one at every viewport", () => {
      expect(plan.shots.map((shot) => shot.fileName)).toEqual([
        "story-shared-button--primary-360x800.png",
        "route-home-360x800.png",
        "route-results-3f0c-a-1-360x800.png",
        "story-shared-button--primary-1440x900.png",
        "route-home-1440x900.png",
        "route-results-3f0c-a-1-1440x900.png",
      ]);
    });

    it("opens a story alone and a route in the built app, with its API mock", () => {
      expect(plan.shots[0]).toMatchObject({
        kind: "story",
        url: `${STORYBOOK_ORIGIN}/iframe.html?id=shared-button--primary&viewMode=story`,
        api: "none",
      });
      expect(plan.shots[2]).toMatchObject({
        kind: "route",
        url: `${APP_ORIGIN}/results/3f0c?a=1`,
        api: "results",
      });
    });

    it("records the commit and that the list was named", () => {
      expect(plan.takenOn).toBe(COMMIT);
      expect(plan.source).toBe("request");
      expect(plan.viewports).toEqual([phone, desktop]);
    });
  });

  describe("given two paths that make the same file name", () => {
    it("tells them apart by a number", () => {
      const plan = createPlan(
        request({ routes: ["/a-b", "/a/b"] }),
        COMMIT,
        null,
      );

      expect(plan.shots.map((shot) => shot.fileName)).toEqual([
        "route-a-b-360x800.png",
        "route-a-b-2-360x800.png",
      ]);
    });
  });

  describe("given a story Storybook does not have", () => {
    it("names it", () => {
      expect(() =>
        createPlan(request({ stories: ["home-hero--missing"] }), COMMIT, index),
      ).toThrow("Storybook has no story home-hero--missing.");
    });
  });

  describe("given the changed files of a pull request", () => {
    it("takes their stories", () => {
      const plan = createPlan(
        request({ changedFiles: ["src/components/home/Hero/Hero.tsx"] }),
        COMMIT,
        index,
      );

      expect(plan.source).toBe("changed-files");
      expect(plan.shots.map((shot) => shot.target)).toEqual([
        "home-hero--default",
      ]);
    });

    it("takes nothing without a Storybook build", () => {
      const plan = createPlan(
        request({ changedFiles: ["README.md"] }),
        COMMIT,
        null,
      );

      expect(plan.shots).toEqual([]);
    });
  });

  describe("given more than 150 pictures", () => {
    it("asks for fewer", () => {
      const routes = Array.from({ length: 51 }, (_, item) => `/r${item}`);

      expect(() =>
        createPlan(
          request({
            routes,
            viewports: [phone, desktop, { width: 768, height: 1024 }],
          }),
          COMMIT,
          null,
        ),
      ).toThrow(/153 pictures asked for, at most 150/);
    });
  });
});
