import { QUIZ_PROJECT_IDS } from "../src/constants/quiz.ts";
import { QUIZ_LIST_TAGS } from "../src/constants/quiz-list.ts";
import quizList from "../src/utils/vitest/quiz-list.json" with { type: "json" };

// Checks that the API has every quiz the app has no data of its own for: each
// opens at its slug, is in the lists and has its result modules. It only
// reads public addresses. It fails and names what is missing. Run it with
// `node scripts/check-quizzes-in-api.mjs`; VITE_API_URL names another API.
const API_URL = process.env.VITE_API_URL || "https://api.mypolitics.pl/api";
const LANGUAGE = "pl";
const ATTEMPTS = 3;
const TIMEOUT_MS = 30_000;

const slugs = quizList
  .map((quiz) => quiz.slugs[0])
  .filter((slug) => !(slug in QUIZ_PROJECT_IDS));

/** The body of a reply, or `undefined` when the address is not found. */
const read = async (path, params = {}, attempt = 1) => {
  const query = new URLSearchParams({ ...params, lang: LANGUAGE });

  try {
    const response = await fetch(`${API_URL}${path}?${query}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (response.status === 404) return undefined;
    if (!response.ok) throw new Error(`${path} answered ${response.status}`);

    return await response.json();
  } catch (error) {
    if (attempt === ATTEMPTS) throw error;

    return read(path, params, attempt + 1);
  }
};

const findMissing = async (slug, listedSlugs) => {
  const missing = [];
  const survey = await read(`/v1/survey/${slug}`);

  if (survey?.id === undefined) {
    missing.push("no quiz at this slug");
  } else {
    const sections = await read(`/v1/survey/${survey.id}/result-sections`);

    if (!Array.isArray(sections) || sections.length === 0) {
      missing.push("no result modules");
    }
  }

  if (!listedSlugs.has(slug)) missing.push("not in the lists (no tag)");

  return missing;
};

const list = await read("/v1/survey", { tags: QUIZ_LIST_TAGS.join(",") });

if (!Array.isArray(list)) throw new Error("The list of quizzes is no list");

const listedSlugs = new Set(list.flatMap((quiz) => quiz.slugs ?? []));
let failed = 0;

for (const slug of slugs) {
  const missing = await findMissing(slug, listedSlugs);

  if (missing.length > 0) {
    failed += 1;
    console.log(`MISSING ${slug}: ${missing.join(", ")}`);
  } else {
    console.log(`ok      ${slug}`);
  }
}

console.log(
  `\n${slugs.length - failed} of ${slugs.length} quizzes are ready in ${API_URL}`,
);

if (failed > 0) process.exitCode = 1;
