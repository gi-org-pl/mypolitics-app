import { describe, expect, it } from "vitest";

import type { ScreenshotPlan, Shot } from "./plan.ts";
import {
  createSection,
  replaceSection,
  SECTION_END,
  SECTION_START,
} from "./section.ts";

const COMMIT = "0123456789abcdef0123456789abcdef01234567";
const context = {
  repositoryUrl: "https://github.com/gi-org-pl/mypolitics-app",
  assetsUrl:
    "https://github.com/gi-org-pl/mypolitics-app/blob/feedc0de/pr-7/0123456",
  runUrl: "https://github.com/gi-org-pl/mypolitics-app/actions/runs/1",
};

const shot = (fields: Partial<Shot>): Shot => ({
  kind: "story",
  target: "shared-button--primary",
  viewport: { width: 360, height: 800 },
  url: "",
  fileName: "story-shared-button--primary-360x800.png",
  api: "none",
  ...fields,
});

const plan = (shots: Shot[], source: ScreenshotPlan["source"] = "request") => ({
  takenOn: COMMIT,
  source,
  viewports: [],
  shots,
});

describe("createSection()", () => {
  describe("given up to four pictures", () => {
    const section = createSection(
      plan([
        shot({}),
        shot({
          kind: "route",
          target: "/results/a?b=1&c=2",
          fileName: "route-results-a-b-1-c-2-360x800.png",
        }),
      ]),
      context,
    );

    it("sits between the markers and names the commit and the run", () => {
      expect(section.startsWith(`${SECTION_START}\n## Screenshots`)).toBe(true);
      expect(section.endsWith(SECTION_END)).toBe(true);
      expect(section).toContain(
        `[\`0123456\`](https://github.com/gi-org-pl/mypolitics-app/commit/${COMMIT})`,
      );
      expect(section).toContain(`(${context.runUrl})`);
    });

    it("shows every picture in the open, by the commit that added it", () => {
      expect(section).not.toContain("<details>");
      expect(section).toContain(
        "**Story <code>shared-button--primary</code>**",
      );
      expect(section).toContain(
        `<img src="${context.assetsUrl}/story-shared-button--primary-360x800.png?raw=true" alt="shared-button--primary at 360x800">`,
      );
    });

    it("escapes a path for HTML", () => {
      expect(section).toContain(
        "**Route <code>/results/a?b=1&amp;c=2</code>**",
      );
    });
  });

  describe("given more than four pictures", () => {
    it("folds them per story, with its viewports in the summary", () => {
      const sizes = [360, 768, 1024, 1280, 1440];
      const section = createSection(
        plan(
          sizes.map((width) =>
            shot({
              viewport: { width, height: 900 },
              fileName: `story-a--b-${width}x900.png`,
            }),
          ),
        ),
        context,
      );

      expect(section.match(/<details>/g)).toHaveLength(1);
      expect(section).toContain(
        "<summary>Story <code>shared-button--primary</code> - 360x900, 768x900, 1024x900, 1280x900, 1440x900</summary>",
      );
    });
  });

  describe("given stories found from the changed files", () => {
    it("says so and how to name others", () => {
      expect(
        createSection(plan([shot({})], "changed-files"), context),
      ).toContain(
        "a fenced `screenshots` block in this description names others",
      );
    });
  });

  describe("given no picture", () => {
    it("says that there was nothing to capture", () => {
      expect(createSection(plan([], "changed-files"), context)).toContain(
        "Nothing to capture",
      );
    });
  });
});

describe("replaceSection()", () => {
  const section = `${SECTION_START}\nnew\n${SECTION_END}`;

  it("replaces the previous section and keeps the rest", () => {
    const body = `## Changes\n\n${SECTION_START}\nold\n${SECTION_END}\n\nFooter`;

    expect(replaceSection(body, section)).toBe(
      `## Changes\n\n${section}\n\nFooter`,
    );
  });

  it("adds the section at the end when there is none", () => {
    expect(replaceSection("## Changes\n\n", section)).toBe(
      `## Changes\n\n${section}\n`,
    );
    expect(replaceSection("", section)).toBe(`${section}\n`);
  });

  it("adds it at the end when only the start marker is there", () => {
    expect(replaceSection(`Text ${SECTION_START}`, section)).toBe(
      `Text ${SECTION_START}\n\n${section}\n`,
    );
  });
});
