import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";

import { getProjectFront } from "./getProjectFront";

const PROJECT = {
  key: "p",
  versions: [createAdminQuiz({ id: "new" }), createAdminQuiz({ id: "live" })],
  hasNewVersion: true,
};

describe("getProjectFront()", () => {
  it("is the live version", () => {
    expect(getProjectFront({ ...PROJECT, liveId: "live" })?.id).toBe("live");
  });

  it("is the newest one when none is live", () => {
    expect(getProjectFront(PROJECT)?.id).toBe("new");
  });
});
