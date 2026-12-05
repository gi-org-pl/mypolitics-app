import { describe, expect, it } from "vitest";

import { toWebSiteId } from "./toWebSiteId";

describe("toWebSiteId()", () => {
  it("identifies the site by its address", () => {
    expect(toWebSiteId()).toBe("https://mypolitics.pl/#website");
  });
});
