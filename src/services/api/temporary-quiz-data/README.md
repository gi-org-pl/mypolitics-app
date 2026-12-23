# Temporary quiz data

**Everything in this folder is temporary.** It is the result modules of the two quizzes whose surveys in the API have
no result sections: `qt-2025` and `prezydencki2025`. Every other quiz comes from the API with its sections.

| File                                            | What it is                                                                                                                                                                                     |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.ts`                                      | The only entry: `TEMPORARY_RESULT_MODULE_LISTS` and `TEMPORARY_RESULT_MODULE_ORIENTATIONS`, both by quiz slug                                                                                  |
| `result-modules-mypolitics.ts`                  | The list of `qt-2025`                                                                                                                                                                          |
| `result-modules-prezydencki2025.ts`             | The list of `prezydencki2025`                                                                                                                                                                  |
| `result-module-orientations-prezydencki2025.ts` | The type and name of each orientation that list points at. The earlier versions of the quiz have the same orientations under other identifiers, and the list is put onto them by type and name |

## Rules

- Only the API service (`src/services/api/`) imports this folder, and only through `index.ts`
  (`@/services/api/temporary-quiz-data`). `imports.test.ts` fails otherwise. Tests and fixtures elsewhere may read the
  data; they reach no build.
- A list from the API wins over the list here (`readSurveyResultModules`), so a version with sections in the API stops
  using its list at once.
- A survey finds its list through its project (`QUIZ_PROJECT_IDS` in `src/constants/quiz.ts`).

## When to delete it

A version of these two quizzes published with its result sections does not need the lists. The versions published before
it do: a result names the version it was taken on, and those versions have no sections. The folder can go once every
version that results still name has sections in the API, or once the app stops showing results of the earlier versions.
