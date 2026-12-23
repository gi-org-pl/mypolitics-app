import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";

// The deployments watch the quiz lists of the app by their tags, which a shell
// script cannot import. This test reads the script, so that a new tag that is
// missing there fails here.

const SCRIPT = path.join(
  process.cwd(),
  "scripts/deploy/read-quiz-list-version.sh",
);

describe("the version of the quiz lists", () => {
  it("covers the quizzes of every tag that puts a quiz on a list of the app", () => {
    const tags = readFileSync(SCRIPT, "utf8").match(/^TAGS=(\S+)$/m)?.[1];

    expect(tags?.split(",").sort()).toEqual(
      Object.keys(QUIZ_SPECIAL_TAGS).sort(),
    );
  });
});
