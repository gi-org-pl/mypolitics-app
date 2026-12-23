import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";

// The deployment of the dev site watches the quiz lists of the app by their
// tags, which a workflow cannot import. This test reads the workflow, so that
// a new tag that is missing there fails here.

const WORKFLOW = path.join(process.cwd(), ".github/workflows/deploy-dev.yml");

describe("the deployment of the dev site", () => {
  it("watches the quizzes of every tag that puts a quiz on a list of the app", () => {
    const tags = readFileSync(WORKFLOW, "utf8").match(/^ +TAGS: (\S+)$/m)?.[1];

    expect(tags?.split(",").sort()).toEqual(
      Object.keys(QUIZ_SPECIAL_TAGS).sort(),
    );
  });
});
