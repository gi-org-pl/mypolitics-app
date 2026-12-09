import { describe, expect, it } from "vitest";

import { HomeFirstQuestionMap } from "../HomeFirstQuestionMap/HomeFirstQuestionMap";
import { loadHomeFirstQuestionMap } from "./loadHomeFirstQuestionMap";

describe("loadHomeFirstQuestionMap()", () => {
  it("downloads the map as the default export a lazy component takes", async () => {
    await expect(loadHomeFirstQuestionMap()).resolves.toEqual({
      default: HomeFirstQuestionMap,
    });
  });
});
