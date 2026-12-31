import { beforeEach, describe, expect, it, vi } from "vitest";

import { hasPosthogConsent } from "./hasPosthogConsent";
import { sendPosthogEvent } from "./sendPosthogEvent";
import { sendPosthogOnce } from "./sendPosthogOnce";

vi.mock("./sendPosthogEvent", () => ({ sendPosthogEvent: vi.fn() }));
vi.mock("./hasPosthogConsent", () => ({
  hasPosthogConsent: vi.fn(() => true),
}));

describe("sendPosthogOnce()", () => {
  beforeEach(() => vi.mocked(sendPosthogEvent).mockClear());

  it("sends an event of a scope once, without the scope", () => {
    sendPosthogOnce("draft-1", "editor_tab_opened", { tab: "basics" });
    sendPosthogOnce("draft-1", "editor_tab_opened", { tab: "basics" });

    expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
      "editor_tab_opened",
      { tab: "basics" },
    );
  });

  it("tells apart another scope and other parameters", () => {
    sendPosthogOnce("draft-2", "editor_tab_opened", { tab: "basics" });
    sendPosthogOnce("draft-2", "editor_tab_opened", { tab: "results" });
    sendPosthogOnce("draft-3", "editor_tab_opened", { tab: "basics" });

    expect(sendPosthogEvent).toHaveBeenCalledTimes(3);
  });

  it("does not count an event that happened without the consent", () => {
    vi.mocked(hasPosthogConsent).mockReturnValueOnce(false);
    sendPosthogOnce("draft-4", "editor_tab_opened", { tab: "basics" });
    expect(sendPosthogEvent).not.toHaveBeenCalled();

    sendPosthogOnce("draft-4", "editor_tab_opened", { tab: "basics" });
    expect(sendPosthogEvent).toHaveBeenCalledOnce();
  });
});
