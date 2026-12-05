import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";

import { getLegacyRedirectTarget } from "./getLegacyRedirectTarget";

describe("getLegacyRedirectTarget()", () => {
  it.each([
    ["/rules", PATHS.terms],
    ["/rules.pdf", PATHS.terms],
    ["/privacy.pdf", PATHS.privacy],
    ["/gdpr.pdf", PATHS.gdpr],
  ])("finds the page that replaced %s", (address, target) => {
    expect(getLegacyRedirectTarget(address)).toBe(target);
  });

  it.each([
    "/rules/",
    "/rules//",
    "/RULES",
    "/Rules/",
  ])("finds it for %s, as the router matches it", (address) => {
    expect(getLegacyRedirectTarget(address)).toBe(PATHS.terms);
  });

  it.each(["/old", "/", ""])("finds nothing for %j", (address) => {
    expect(getLegacyRedirectTarget(address)).toBeUndefined();
  });
});
