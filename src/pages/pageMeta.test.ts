import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The root route gives every page the head of the empty shell, which is the
// result's head, indexed: it is what a result is served with. A page that
// exports no `meta` of its own keeps that head - a wrong title, and indexed.
// This test reads the routes themselves, so that a page added without its
// own `meta` fails here.
const PAGES = path.join(process.cwd(), "src/pages");

const pageFiles = readdirSync(PAGES).filter(
  (file) =>
    file.endsWith(".tsx") &&
    !file.endsWith(".test.tsx") &&
    !file.endsWith(".stories.tsx"),
);

describe("the pages of the app", () => {
  it("are found", () => {
    expect(pageFiles.length).toBeGreaterThan(0);
  });

  it.each(
    pageFiles.filter((file) =>
      readFileSync(path.join(PAGES, file), "utf8").includes("export default"),
    ),
  )("%s gives its own head tags (`meta`)", (file) => {
    expect(readFileSync(path.join(PAGES, file), "utf8")).toMatch(
      /export const meta\b/,
    );
  });
});
