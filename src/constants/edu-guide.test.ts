import { describe, expect, it } from "vitest";

import { EDU_GUIDE_LINK_PATH, EDU_GUIDE_PUBLISHED } from "./edu-guide";
import { PATHS } from "./paths";

describe("EDU_GUIDE_LINK_PATH", () => {
  it("is the guide's page only while the guide is published", () => {
    expect(EDU_GUIDE_LINK_PATH).toBe(
      EDU_GUIDE_PUBLISHED ? PATHS.eduGuide : undefined,
    );
  });
});
