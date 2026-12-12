// Reads the quizzes the app takes from the API and writes each as
// `src/services/api/temporary-quiz-data/api-<slug>.json`: the project, its
// latest survey in every language the project supports, and the survey's
// result sections, as the API sends them. The bundle of each quiz
// (`quiz-bundle-<slug>.json`) is generated from that file by
// `src/services/api/utils/quiz-bundle/toApiQuizBundle.test.ts`.
//
// Only GET requests: the script never writes to the API.
//
//   node scripts/quiz-bundles/export-api-quizzes.mjs [--api https://api.mypolitics.pl] [slug ...]
//
// The project's count of solved quizzes is left out, so that a new export
// changes the file only when the quiz changed.

import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";

import { QUIZ_PROJECT_IDS } from "../../src/constants/quiz.ts";

const DATA_FOLDER = "src/services/api/temporary-quiz-data";
const DEFAULT_API = "https://api.mypolitics.pl";

const readArguments = (argv) => {
  const apiIndex = argv.indexOf("--api");
  const api = apiIndex === -1 ? DEFAULT_API : argv[apiIndex + 1];
  const slugs = argv.filter(
    (value, index) =>
      value !== "--api" && (apiIndex === -1 || index !== apiIndex + 1),
  );

  return { api: api.replace(/\/+$/, ""), slugs };
};

const getJson = async (url) => {
  const response = await fetch(url, {
    headers: { accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`GET ${url} answered ${response.status}`);
  }

  return response.json();
};

const exportQuiz = async (api, slug, projectId) => {
  const { totalSolvedSurveys: _count, ...project } = await getJson(
    `${api}/api/v1/project/${projectId}`,
  );
  const surveyId = project.latestSurveyId;
  const surveys = {};
  const resultSections = {};

  for (const language of project.supportedLanguages) {
    surveys[language] = await getJson(
      `${api}/api/v1/survey/${surveyId}?all=true&lang=${language}`,
    );
    resultSections[language] = await getJson(
      `${api}/api/v1/survey/${surveyId}/result-sections?all=true&lang=${language}`,
    );
  }

  const path = resolve(`${DATA_FOLDER}/api-${slug}.json`);

  writeFileSync(
    path,
    `${JSON.stringify(
      {
        exportedFrom: api,
        exportedOn: new Date().toISOString().slice(0, 10),
        project,
        surveys,
        resultSections,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  return { slug, surveyId, path };
};

const { api, slugs } = readArguments(process.argv.slice(2));
const chosen = slugs.length > 0 ? slugs : Object.keys(QUIZ_PROJECT_IDS);

for (const slug of chosen) {
  const projectId = QUIZ_PROJECT_IDS[slug];

  if (!projectId) {
    throw new Error(`${slug} is not a quiz of the API (QUIZ_PROJECT_IDS)`);
  }

  const { surveyId, path } = await exportQuiz(api, slug, projectId);

  console.log(`${slug}: survey ${surveyId} -> ${path}`);
}
