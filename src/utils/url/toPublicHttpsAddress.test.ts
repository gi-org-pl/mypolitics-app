import { describe, expect, it } from "vitest";

import { toPublicHttpsAddress } from "./toPublicHttpsAddress";

describe("toPublicHttpsAddress()", () => {
  describe("given a whole https address on a host with a domain", () => {
    it.each([
      "https://partia.pl",
      "https://www.partia.pl:8080/program?rok=2026#cele",
      "https://żółw.pl/ścieżka",
      "https://xn--w-uga1v8h.pl",
    ])("gives it back as it is written: %s", (address) => {
      expect(toPublicHttpsAddress(` ${address} `)).toBe(address);
    });
  });

  describe("given an address written loosely", () => {
    it.each([
      ["https:partia.pl", "https://partia.pl/"],
      ["https:///partia.pl", "https://partia.pl/"],
      ["https://partia.pl/nasz program", "https://partia.pl/nasz%20program"],
      ["https://partia.pl\\program", "https://partia.pl/program"],
    ])("gives %s as browsers read it", (address, read) => {
      expect(toPublicHttpsAddress(address)).toBe(read);
    });
  });

  describe("given a host the API refuses", () => {
    it.each([
      "https://partia",
      "https://moja_partia.pl",
      "https://-partia.pl",
      "https://partia..pl",
      "https://partia.p",
    ])("gives nothing for %s", (address) => {
      expect(toPublicHttpsAddress(address)).toBeUndefined();
    });
  });

  describe("given something that is not an https address", () => {
    it.each(["", "partia.pl", "http://partia.pl", "mailto:a@partia.pl"])(
      "gives nothing for '%s'",
      (address) => {
        expect(toPublicHttpsAddress(address)).toBeUndefined();
      },
    );
  });

  describe("given an address longer than the API takes", () => {
    it("gives nothing", () => {
      const start = "https://partia.pl/";
      const longest = start + "a".repeat(2048 - start.length);

      expect(toPublicHttpsAddress(longest)).toBe(longest);
      expect(toPublicHttpsAddress(`${longest}a`)).toBeUndefined();
    });
  });
});
