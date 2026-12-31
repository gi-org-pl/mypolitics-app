import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import { reportMyQuizTask } from "./reportMyQuizTask";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

describe("reportMyQuizTask()", () => {
  beforeEach(() => {
    vi.mocked(sendPosthogEvent).mockClear();
    vi.mocked(sendFileDownloaded).mockClear();
  });

  it.each([
    ["new-version", ["editor_draft_created", { way: "new-version" }]],
    ["duplicate", ["editor_draft_created", { way: "duplicate" }]],
    ["send", ["editor_quiz_sent"]],
    ["withdraw", ["editor_quiz_withdrawn"]],
  ] as const)("tells that %s worked", (kind, event) => {
    reportMyQuizTask(kind, true);

    expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([event]);
  });

  it("tells of an exported quiz as of a file", () => {
    reportMyQuizTask("export", true);

    expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("quiz-draft");
  });

  it.each(["copy", "delete"] as const)("leaves out that %s worked", (kind) => {
    reportMyQuizTask(kind, true);

    expect(sendPosthogEvent).not.toHaveBeenCalled();
  });

  it.each([
    ["conflict", "conflict"],
    [false, "failed"],
  ] as const)("tells what failed and why (%s)", (outcome, reason) => {
    reportMyQuizTask("send", outcome);

    expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith("editor_failed", {
      action: "send",
      reason,
    });
  });
});
