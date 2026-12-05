import { describe, expect, it } from "vitest";

import { toGtmId } from "./toGtmId";

describe("toGtmId()", () => {
  describe("given a container identifier", () => {
    it.each([
      ["GTM-PK4LNT7", "GTM-PK4LNT7"],
      [" gtm-abc123 ", "GTM-ABC123"],
    ])("reads %j as %s", (value, id) => {
      expect(toGtmId(value)).toBe(id);
    });
  });

  describe("given nothing or something else", () => {
    it.each([
      undefined,
      "",
      "  ",
      "G-ABC123",
      "GTM-",
      "GTM-AB C",
      "https://x",
    ])("reads %j as no container", (value) => {
      expect(toGtmId(value)).toBeUndefined();
    });
  });
});
