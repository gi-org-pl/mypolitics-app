import { describe, expect, it } from "vitest";

import { getOwnerQuizzesHttp } from "./getOwnerQuizzesHttp";

describe("getOwnerQuizzesHttp()", () => {
  it("sends the session cookie", () => {
    expect(getOwnerQuizzesHttp().defaults.withCredentials).toBe(true);
  });

  it("is made once", () => {
    expect(getOwnerQuizzesHttp()).toBe(getOwnerQuizzesHttp());
  });
});
