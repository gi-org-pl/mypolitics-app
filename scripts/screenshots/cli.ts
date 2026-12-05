import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { createPlan, type ScreenshotPlan, type StoryIndex } from "./plan.ts";
import {
  createRequest,
  needsStorybook,
  type ScreenshotRequest,
} from "./request.ts";
import { createSection, replaceSection } from "./section.ts";

// The steps of .github/workflows/screenshots.yml that are not a build or the
// capture itself. Run with Node 24, which runs TypeScript as it is:
//
//   node scripts/screenshots/cli.ts request   what to capture, from the inputs or the pull request
//   node scripts/screenshots/cli.ts plan      the list of pictures, once Storybook is built
//   node scripts/screenshots/cli.ts section   the section of the description, into BODY_FILE
//
// `request` and `plan` print `name=value` lines for $GITHUB_OUTPUT. The files
// are kept in SCREENSHOTS_DIR.

const outDir = path.resolve(process.env.SCREENSHOTS_DIR ?? "screenshots-out");
const env = (name: string): string => process.env[name] ?? "";

const readJson = <T>(file: string): T =>
  JSON.parse(readFileSync(file, "utf8")) as T;

const readGitHub = async (address: string): Promise<Response> => {
  const response = await fetch(`${env("GITHUB_API_URL")}${address}`, {
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env("GH_TOKEN")}`,
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status} to ${address}.`);
  }

  return response;
};

interface PullRequest {
  body: string | null;
  head: { ref: string; repo: { full_name: string } | null };
}

const readPullRequest = async (number: string) => {
  const repository = env("GITHUB_REPOSITORY");
  const response = await readGitHub(`/repos/${repository}/pulls/${number}`);
  const pullRequest = (await response.json()) as PullRequest;
  const branch = env("REF_NAME");

  // A run started by hand captures the branch it was started on, so it may
  // only publish to the pull request of that branch.
  if (
    env("EVENT_NAME") === "workflow_dispatch" &&
    (pullRequest.head.ref !== branch ||
      pullRequest.head.repo?.full_name !== repository)
  ) {
    throw new Error(
      `Pull request ${number} is not the one of branch ${branch}: start the run on its branch.`,
    );
  }

  const changedFiles: string[] = [];

  // GitHub lists at most 3000 files of a pull request, 100 per page.
  for (let page = 1; page <= 30; page++) {
    const files = (await (
      await readGitHub(
        `/repos/${repository}/pulls/${number}/files?per_page=100&page=${page}`,
      )
    ).json()) as { filename: string }[];

    changedFiles.push(...files.map((file) => file.filename));

    if (files.length < 100) break;
  }

  return { body: pullRequest.body ?? "", changedFiles };
};

const request = async () => {
  const number = env("PR");

  if (number !== "" && !/^[1-9]\d*$/.test(number)) {
    throw new Error(`"${number}" is not the number of a pull request.`);
  }

  const pullRequest = number === "" ? null : await readPullRequest(number);
  const screenshotRequest = createRequest({
    stories: env("STORIES"),
    routes: env("ROUTES"),
    viewports: env("VIEWPORTS"),
    prBody: pullRequest?.body ?? null,
    changedFiles: pullRequest?.changedFiles ?? [],
  });

  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    path.join(outDir, "request.json"),
    JSON.stringify(screenshotRequest, null, 2),
  );
  console.log(`storybook=${needsStorybook(screenshotRequest)}`);
  console.log(`app=${screenshotRequest.routes.length > 0}`);
};

const plan = () => {
  const screenshotRequest = readJson<ScreenshotRequest>(
    path.join(outDir, "request.json"),
  );
  const index = needsStorybook(screenshotRequest)
    ? readJson<StoryIndex>(path.resolve("storybook-static", "index.json"))
    : null;
  const screenshotPlan = createPlan(screenshotRequest, env("TAKEN_ON"), index);

  writeFileSync(
    path.join(outDir, "plan.json"),
    JSON.stringify(screenshotPlan, null, 2),
  );
  console.log(`shots=${screenshotPlan.shots.length}`);
};

const section = () => {
  const screenshotPlan = readJson<ScreenshotPlan>(
    path.join(outDir, "plan.json"),
  );
  const bodyFile = env("BODY_FILE");
  const text = createSection(screenshotPlan, {
    repositoryUrl: `${env("GITHUB_SERVER_URL")}/${env("GITHUB_REPOSITORY")}`,
    assetsUrl: env("ASSETS_URL"),
    runUrl: env("RUN_URL"),
  });

  writeFileSync(bodyFile, replaceSection(readFileSync(bodyFile, "utf8"), text));
};

const commands: Record<string, () => void | Promise<void>> = {
  request,
  plan,
  section,
};
const command = commands[process.argv[2] ?? ""];

if (!command) {
  throw new Error(
    "Usage: node scripts/screenshots/cli.ts request|plan|section",
  );
}

await command();
