import { describe, expect, it } from "vitest";

import { toOrganizationId } from "./toOrganizationId";

describe("toOrganizationId()", () => {
  it("identifies the organisation by its own address", () => {
    expect(toOrganizationId()).toBe("https://gi.org.pl/#organization");
  });
});
