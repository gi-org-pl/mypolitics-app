import { describe, expect, it } from "vitest";

import { getAdminHttpClient } from "./getAdminHttpClient";

describe("getAdminHttpClient()", () => {
  it("sends the session cookie", () => {
    expect(getAdminHttpClient().defaults.withCredentials).toBe(true);
  });

  it("is made once", () => {
    expect(getAdminHttpClient()).toBe(getAdminHttpClient());
  });

  it("asks the API of the build", () => {
    expect(getAdminHttpClient().defaults.baseURL).toMatch(/^https?:\/\//);
  });
});
