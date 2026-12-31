import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const WORKFLOW = readFileSync(
  path.join(process.cwd(), ".github/workflows/deploy-production.yml"),
  "utf8",
);

const GUARDS = [
  ...WORKFLOW.matchAll(
    /- name: Check who started the run\n(?:.*\n)*?\s+run: \|\n((?:\s{10}.*\n)+)/g,
  ),
].map((match) => match[1].replace(/^ {10}/gm, ""));

function run(guard: string, actor: string, ref: string) {
  return spawnSync("bash", ["-c", guard], {
    env: { ...process.env, ACTOR: actor, REF: ref },
    encoding: "utf8",
  });
}

describe("who may start deploy-production", () => {
  it("checks in the job that builds and in the job that publishes", () => {
    expect(GUARDS).toHaveLength(2);
    expect(WORKFLOW).toMatch(
      /publish:[\s\S]*?steps:\n\s+- name: Check who started the run/,
    );
    expect(WORKFLOW).toContain("ACTOR: ${{ github.triggering_actor }}");
  });

  it.each(["AdrianOrlow", "oskarbarcz", "gieniek-ai"])(
    "lets %s publish any commit",
    (actor) => {
      for (const guard of GUARDS) {
        expect(run(guard, actor, "").status).toBe(0);
        expect(run(guard, actor, "live").status).toBe(0);
        expect(run(guard, actor, "abc123").status).toBe(0);
      }
    },
  );

  it("lets the hourly rebuild republish the live commit", () => {
    for (const guard of GUARDS) {
      expect(run(guard, "github-actions[bot]", "live").status).toBe(0);
    }
  });

  it.each([
    ["github-actions[bot]", ""],
    ["github-actions[bot]", "0123456789abcdef0123456789abcdef01234567"],
    ["someone-else", "live"],
    ["someone-else", ""],
    ["adrianorlow-fake", ""],
  ])("refuses %s with the ref '%s' and says why", (actor, ref) => {
    for (const guard of GUARDS) {
      const result = run(guard, actor, ref);

      expect(result.status).toBe(1);
      expect(result.stdout).toContain(`::error::${actor} may not publish`);
    }
  });
});
