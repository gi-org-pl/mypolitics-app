import { describe, expect, it } from "vitest";

import { listAdminQuizSortOptions } from "./listAdminQuizSortOptions";

const listValues = (hasSolves: boolean) =>
  listAdminQuizSortOptions(hasSolves).map(({ value }) => value);

describe("listAdminQuizSortOptions", () => {
  it("offers the orders by solves when the solves are known", () => {
    expect(listValues(true)).toEqual([
      "newest",
      "oldest",
      "most-solved",
      "least-solved",
      "title",
      "title-desc",
    ]);
  });

  it("leaves them out when they are not", () => {
    expect(listValues(false)).toEqual([
      "newest",
      "oldest",
      "title",
      "title-desc",
    ]);
  });
});
