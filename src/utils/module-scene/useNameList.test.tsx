import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useNameList } from "./useNameList";

const join = (...names: string[]) =>
  renderHookWithI18n(() => useNameList()).result.current(names);

describe("useNameList", () => {
  it("quotes a single name, and joins two", () => {
    expect(join("Lew")).toBe("„Lew”");
    expect(join("Lew", "Orzeł")).toBe("„Lew” i „Orzeł”");
  });
});
