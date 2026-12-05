import { describe, expect, it } from "vitest";

import {
  createRequest,
  getViewportHeight,
  needsStorybook,
  parseList,
  parseRequestBlock,
  parseRoutes,
  parseStoryIds,
  parseViewports,
  type RequestInputs,
} from "./request.ts";

const noInputs: RequestInputs = {
  stories: "",
  routes: "",
  viewports: "",
  prBody: null,
  changedFiles: [],
};

describe("parseList()", () => {
  it("splits on commas and new lines, trims and drops empty items", () => {
    expect(parseList(" a, b\nc ,, \n")).toEqual(["a", "b", "c"]);
  });

  it("keeps the first of repeated items", () => {
    expect(parseList("a,b,a")).toEqual(["a", "b"]);
  });
});

describe("getViewportHeight()", () => {
  it("gives a phone, a tablet and a desktop width the height of its kind", () => {
    expect(getViewportHeight(360)).toBe(800);
    expect(getViewportHeight(768)).toBe(1024);
    expect(getViewportHeight(1440)).toBe(900);
  });
});

describe("parseViewports()", () => {
  it("turns widths into viewports", () => {
    expect(parseViewports("360, 1440")).toEqual([
      { width: 360, height: 800 },
      { width: 1440, height: 900 },
    ]);
  });

  it("refuses a width that is not a whole number in range", () => {
    expect(() => parseViewports("360px")).toThrow(/360px/);
    expect(() => parseViewports("100")).toThrow(/100/);
    expect(() => parseViewports("5000")).toThrow(/5000/);
  });

  it("refuses no width and more than five", () => {
    expect(() => parseViewports(" , ")).toThrow(/No viewport/);
    expect(() => parseViewports("300,400,500,600,700,800")).toThrow(
      /At most 5/,
    );
  });
});

describe("parseStoryIds()", () => {
  it("accepts the ids Storybook builds", () => {
    expect(
      parseStoryIds(
        "account-accountsetupform--default, results-axis--save-failed",
      ),
    ).toEqual([
      "account-accountsetupform--default",
      "results-axis--save-failed",
    ]);
  });

  it("refuses a title, a path or an id without a story", () => {
    expect(() => parseStoryIds("Account/AccountSetupForm")).toThrow(
      /not a Storybook story id/,
    );
    expect(() => parseStoryIds("account-accountsetupform")).toThrow();
    expect(() => parseStoryIds("a--b; rm -rf /")).toThrow();
  });
});

describe("parseRoutes()", () => {
  it("accepts paths of the app with a query", () => {
    expect(parseRoutes("/, /results/3f0c?view=full")).toEqual([
      "/",
      "/results/3f0c?view=full",
    ]);
  });

  it("refuses an address of another host", () => {
    expect(() => parseRoutes("https://example.com/")).toThrow(/not a path/);
    expect(() => parseRoutes("//example.com/")).toThrow(/not a path/);
    expect(() => parseRoutes("results")).toThrow(/not a path/);
  });

  it("refuses a path with spaces, quotes or over 200 characters", () => {
    expect(() => parseRoutes("/a b")).toThrow();
    expect(() => parseRoutes('/a"b')).toThrow();
    expect(() => parseRoutes(`/${"a".repeat(200)}`)).toThrow();
  });
});

describe("parseRequestBlock()", () => {
  describe("given a description without a screenshots block", () => {
    it("finds nothing", () => {
      expect(parseRequestBlock("## Changes\n\n```ts\nconst a = 1;\n```")).toBe(
        null,
      );
    });
  });

  describe("given a screenshots block", () => {
    it("reads its lists, joins a repeated key and skips comments", () => {
      const body = [
        "Intro",
        "",
        "```screenshots",
        "# what the reviewer needs",
        "stories: a--b",
        "stories: c--d",
        "",
        "routes: /",
        "viewports: 360",
        "```",
      ].join("\r\n");

      expect(parseRequestBlock(body)).toEqual({
        stories: "a--b,c--d",
        routes: "/",
        viewports: "360",
      });
    });

    it("refuses a line that is not one of the lists", () => {
      expect(() =>
        parseRequestBlock("```screenshots\nstory: a--b\n```"),
      ).toThrow(/story: a--b/);
      expect(() => parseRequestBlock("```screenshots\na--b\n```")).toThrow();
    });
  });
});

describe("createRequest()", () => {
  describe("given stories or routes in the inputs", () => {
    it("takes them with the default viewports and ignores the description", () => {
      expect(
        createRequest({
          ...noInputs,
          stories: "a--b",
          prBody: "```screenshots\nroutes: /\n```",
        }),
      ).toEqual({
        stories: ["a--b"],
        routes: [],
        viewports: [
          { width: 360, height: 800 },
          { width: 768, height: 1024 },
          { width: 1440, height: 900 },
        ],
        changedFiles: null,
      });
    });
  });

  describe("given a pull request whose description has a block", () => {
    it("takes the block, and its viewports before those of the inputs", () => {
      const request = createRequest({
        ...noInputs,
        viewports: "1440",
        prBody: "```screenshots\nroutes: /quizzes\nviewports: 360\n```",
      });

      expect(request.routes).toEqual(["/quizzes"]);
      expect(request.viewports).toEqual([{ width: 360, height: 800 }]);
      expect(request.changedFiles).toBe(null);
    });
  });

  describe("given a pull request that names nothing", () => {
    it("keeps its changed files to find the stories in", () => {
      const request = createRequest({
        ...noInputs,
        viewports: "768",
        prBody: "No block here",
        changedFiles: ["src/components/home/Hero/Hero.tsx"],
      });

      expect(request.stories).toEqual([]);
      expect(request.viewports).toEqual([{ width: 768, height: 1024 }]);
      expect(request.changedFiles).toEqual([
        "src/components/home/Hero/Hero.tsx",
      ]);
    });
  });

  describe("given neither a list nor a pull request", () => {
    it("says that there is nothing to capture", () => {
      expect(() => createRequest(noInputs)).toThrow(/Nothing to capture/);
    });
  });
});

describe("needsStorybook()", () => {
  const request = { stories: [], routes: ["/"], viewports: [] };

  it("says yes for named stories", () => {
    expect(
      needsStorybook({ ...request, stories: ["a--b"], changedFiles: null }),
    ).toBe(true);
  });

  it("says yes for a changed source file and no for tests and other files", () => {
    expect(
      needsStorybook({
        ...request,
        changedFiles: ["src/components/a/A/A.tsx"],
      }),
    ).toBe(true);
    expect(
      needsStorybook({
        ...request,
        changedFiles: ["src/components/a/A/A.test.tsx", "README.md"],
      }),
    ).toBe(false);
  });

  it("says no for routes alone", () => {
    expect(needsStorybook({ ...request, changedFiles: null })).toBe(false);
  });
});
