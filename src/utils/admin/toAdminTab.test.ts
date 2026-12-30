import { describe, expect, it } from "vitest";

import { toAdminTab } from "./toAdminTab";

describe("toAdminTab()", () => {
  it.each([
    ["/admin/accounts", "accounts"],
    ["/admin/accounts/abc", "accounts"],
    ["/admin/statistics", "statistics"],
    ["/admin/quizzes", "quizzes"],
    ["/admin/quizzes/abc", "quizzes"],
    ["/admin", "quizzes"],
    ["/admin/accountsx", "quizzes"],
  ])("reads %s as %s", (pathname, tab) => {
    expect(toAdminTab(pathname)).toBe(tab);
  });
});
