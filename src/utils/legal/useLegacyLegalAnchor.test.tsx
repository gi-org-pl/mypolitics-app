import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { toLegalAnchor, useLegacyLegalAnchor } from "./useLegacyLegalAnchor";

afterEach(() => window.history.replaceState(null, "", "/"));

describe("toLegalAnchor()", () => {
  it("names the English anchor of an old Polish hash", () => {
    expect(toLegalAnchor("#uzywane-pliki-cookies")).toBe("cookies-used");
    expect(toLegalAnchor("#pelna-tresc")).toBe("full-text");
  });

  it("names nothing for an English anchor or a broken hash", () => {
    expect(toLegalAnchor("#cookies-used")).toBeUndefined();
    expect(toLegalAnchor("#%E0%A4%A")).toBeUndefined();
    expect(toLegalAnchor("")).toBeUndefined();
  });

  it.each(["#constructor", "#toString", "#__proto__"])(
    "names nothing for %s, which every object inherits",
    (hash) => {
      expect(toLegalAnchor(hash)).toBeUndefined();
    },
  );
});

describe("useLegacyLegalAnchor()", () => {
  it("replaces an old hash and keeps the path and the query", () => {
    window.history.replaceState(null, "", "/privacy?a=1#prawa-uzytkownika");

    renderHook(() => useLegacyLegalAnchor());

    expect(window.location.pathname + window.location.search).toBe(
      "/privacy?a=1",
    );
    expect(window.location.hash).toBe("#user-rights");
  });

  it("leaves an English hash as it is", () => {
    window.history.replaceState(null, "", "/privacy#user-rights");

    renderHook(() => useLegacyLegalAnchor());

    expect(window.location.hash).toBe("#user-rights");
  });
});
