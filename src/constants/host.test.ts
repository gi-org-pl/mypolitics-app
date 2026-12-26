// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { QUIZ_ADDRESS, RESULT_ADDRESS, SHELL_ADDRESSES } from "./host";
import { LEGACY_REDIRECTS } from "./redirects";
import { PRERENDER_PATHS } from "./seo";

// The address a page file answers, with a word for every parameter:
// `editor.$draftId_.try.tsx` is `/editor/word/try`.
const toAddress = (file: string) =>
  `/${file
    .replace(/^.*\/|\.tsx$/g, "")
    .split(/\.(?![^[]*\])/)
    .filter((segment) => segment !== "_index")
    .map((segment) =>
      segment
        .replace(/^\$.*$/, "word")
        .replace(/_$/, "")
        .replaceAll(/\[|\]/g, ""),
    )
    .join("/")}`;

const PAGES = Object.keys(import.meta.glob("../pages/*.tsx"))
  .filter((file) => !file.endsWith(".test.tsx") && !file.endsWith("/$.tsx"))
  .map(toAddress);

describe("the addresses of the host", () => {
  it("are read from the pages of the app", () => {
    expect(PAGES).toContain("/");
    expect(PAGES).toContain("/editor/word/try");
    expect(PAGES).toContain("/rules.pdf");
  });

  it.each(PAGES)("answer the page %s", (address) => {
    const isAnswered =
      PRERENDER_PATHS.includes(address) ||
      LEGACY_REDIRECTS.some(({ from }) => from === address) ||
      [RESULT_ADDRESS, QUIZ_ADDRESS, ...SHELL_ADDRESSES].some((pattern) =>
        pattern.test(address),
      );

    expect(isAnswered).toBe(true);
  });
});

describe("the configuration of the host", () => {
  const configuration = readFileSync("wrangler.jsonc", "utf8");

  it("names no address of the site, so a deployment cannot take it over", () => {
    expect(configuration).not.toMatch(/"(?:routes?|custom_domain|zone_\w+)"/);
  });
});
