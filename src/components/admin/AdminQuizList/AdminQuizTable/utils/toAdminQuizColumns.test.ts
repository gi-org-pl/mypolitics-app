import { describe, expect, it } from "vitest";

import { toAdminQuizColumns } from "./toAdminQuizColumns";

const listNames = (columns: Parameters<typeof toAdminQuizColumns>[0]) =>
  [...toAdminQuizColumns(columns).matchAll(/\[(\w+)\]/g)].map(
    ([, name]) => name,
  );

describe("toAdminQuizColumns", () => {
  it("has every column when all of it is known", () => {
    expect(
      listNames({ hasStatus: true, hasSender: true, hasCards: true }),
    ).toEqual([
      "quiz",
      "versions",
      "status",
      "sender",
      "tags",
      "questions",
      "takers",
      "date",
    ]);
  });

  it("leaves out the status, the sender and the numbers when they are not shown", () => {
    expect(
      listNames({ hasStatus: false, hasSender: false, hasCards: false }),
    ).toEqual(["quiz", "versions", "tags", "date"]);
  });
});
