import { describe, expect, it } from "vitest";

import { getLibraryHttpClient } from "./getLibraryHttpClient";

describe("getLibraryHttpClient()", () => {
  it("asks the manifests of the library", () => {
    expect(getLibraryHttpClient().defaults.baseURL).toBe(
      "https://assets.mypolitics.pl/assets/library/manifest/",
    );
  });

  it("sends no cookies", () => {
    expect(getLibraryHttpClient().defaults.withCredentials).toBeFalsy();
  });

  it("is made once", () => {
    expect(getLibraryHttpClient()).toBe(getLibraryHttpClient());
  });
});
