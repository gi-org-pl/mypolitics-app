# Temporary quiz data

**Everything in this folder is temporary.** It is quiz data the app holds only until the quizzes are uploaded to the
API (`api.mypolitics.pl`). It is not part of the app's code: once the API serves a quiz, its data here is dead, and
#479 deletes this folder together with everything only it needs.

## What is here

| File | What it is |
|---|---|
| `index.ts` | The only entry. `TEMPORARY_RESULT_MODULE_LISTS` (the result-module lists by quiz slug) and `loadTemporaryMockedQuizzes` (loads the registry below, only in a build with `VITE_QUIZ_MOCKS=true`) |
| `result-modules-<slug>.ts` | The result-module list of one quiz, each record the body of `POST /v1/survey/{surveyId}/result-sections` plus its `id` |
| `mocked-quizzes.ts` | `TEMPORARY_MOCKED_QUIZZES`: the quizzes the mock of whole quizzes serves (`src/services/api/utils/mock/`), by slug |
| `*.test.ts`, `*.fixtures.ts` | The tests of the data: the lists against the API's rules and the results they resolve to, the registry against `MOCKED_QUIZ_PROJECT_IDS`, and `imports.test.ts` |

Lists here: `mypolitics` (the identity quiz) and `prezydencki2025` (Prezydencki 2025). Both quizzes are in the API; only
their result sections are not.

## Rules

- Only the API service (`src/services/api/`) imports this folder, and only through `index.ts`
  (`@/services/api/temporary-quiz-data`). `imports.test.ts` fails otherwise. Tests and fixtures elsewhere may read the
  data; they reach no build.
- What the app keeps for good stays out of this folder: `QUIZ_COMPARE_LABELS` (`src/constants/result-modules.ts`),
  `QUIZ_PROJECT_IDS` and `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`), and the mock code
  (`src/services/api/utils/mock/`).
- A list from the API wins over the list here (`readSurveyResultModules`), so a quiz whose sections are uploaded stops
  using its list at once, before the list is deleted.

## Uploading a list of a quiz that is in the API

For each record of `result-modules-<slug>.ts`, in order, send its body without `id` (the API gives the id):

```txt
POST /api/v1/survey/{surveyId}/result-sections
```

`surveyId` is the project's latest survey (`GET /api/v1/project/{projectId}`, `latestSurveyId`; the project ids are in
`QUIZ_PROJECT_IDS`). It needs the owner of a draft or an admin. Then check that
`GET /api/v1/survey/{surveyId}/result-sections?lang=pl` returns the list, and delete the quiz's file and its entry in
`TEMPORARY_RESULT_MODULE_LISTS`.

## Removal (#479)

Delete this folder once every quiz in it is in the API, then remove what only it needed: the own-list fallback
(`src/services/api/utils/result-module/getOwnResultModules.ts` and its use), the mock of whole quizzes (the mock
branch of `src/services/api/client/apiClient.ts`, `src/services/api/utils/mock/`, `MOCKED_QUIZ_PROJECT_IDS`,
`VITE_QUIZ_MOCKS`), and the tests and fixtures outside the folder that read the data.
