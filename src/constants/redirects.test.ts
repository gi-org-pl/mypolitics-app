import { describe, expect, it } from "vitest";

import { PATHS } from "./paths";
import { LEGACY_REDIRECTS } from "./redirects";

const froms = LEGACY_REDIRECTS.map((redirect) => redirect.from);

describe("LEGACY_REDIRECTS", () => {
  describe("given the legacy addresses of the legal documents", () => {
    it("sends the terms page and every PDF to the page of its document", () => {
      expect(LEGACY_REDIRECTS).toEqual([
        { from: "/rules", to: PATHS.terms },
        { from: "/rules.pdf", to: PATHS.terms },
        { from: "/privacy.pdf", to: PATHS.privacy },
        { from: "/gdpr.pdf", to: PATHS.gdpr },
      ]);
    });

    it("leaves out the addresses that stay the same", () => {
      expect(froms).not.toContain(PATHS.privacy);
      expect(froms).not.toContain(PATHS.gdpr);
    });
  });

  describe("given any entry", () => {
    it("names each legacy address once", () => {
      expect(new Set(froms).size).toBe(froms.length);
    });

    it("leads in one hop: no target is itself redirected", () => {
      for (const { to } of LEGACY_REDIRECTS) {
        expect(froms).not.toContain(to);
      }
    });

    it("leads to the page of a legal document", () => {
      for (const { to } of LEGACY_REDIRECTS) {
        expect([PATHS.terms, PATHS.privacy, PATHS.gdpr]).toContain(to);
      }
    });
  });
});
