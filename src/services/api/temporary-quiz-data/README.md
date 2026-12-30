# Temporary quiz data

**Everything in this folder is temporary.** It is the result modules of four surveys that were published without result
sections, so that the results already taken on them still open. Nothing else may use it.

| Quiz              | Version | Survey                                 |
| ----------------- | ------- | -------------------------------------- |
| `qt-2025`         | 1       | `60beb898-a4e4-4160-88c4-07a9931ab499` |
| `prezydencki2025` | 1       | `35127907-91bb-473c-9ff7-bb1c3ccd1a0b` |
| `prezydencki2025` | 2       | `d1c3c00b-98eb-4072-8944-07349d2a6b94` |
| `prezydencki2025` | 3       | `270f6c12-6551-4661-bfcf-52635a703928` |

These are all the versions the two quizzes had in the API on 2026-12-30.

| File                                            | What it is                                                                                                                                                                                     |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.ts`                                      | The only entry: `getTemporaryResultModuleKey`, which gives the key of a list for a survey, and the lists and their orientations by that key                                                                                  |
| `result-modules-mypolitics.ts`                  | The list of `qt-2025`                                                                                                                                                                          |
| `result-modules-prezydencki2025.ts`             | The list of `prezydencki2025`                                                                                                                                                                  |
| `result-module-orientations-prezydencki2025.ts` | The type and name of each orientation that list points at. The earlier versions of the quiz have the same orientations under other identifiers, and the list is put onto them by type and name |

## Rules

- Only the API service (`src/services/api/`) imports this folder, and only through `index.ts`
  (`@/services/api/temporary-quiz-data`). `imports.test.ts` fails otherwise. Tests and fixtures elsewhere may read the
  data; they reach no build.
- The lists are a fallback. Sections from the API always win (`readSurveyResultModules`).
- A survey finds its list only by its identifier (`getTemporaryResultModuleKey` in `index.ts`), never by its project or
  its slug. A new version of these quizzes gets nothing from here: it has its sections in the API, or no modules.
- No survey is added to the list.

## When to delete it

When each of the four surveys has its result sections in the API, or when the app no longer has to open results taken on
them. A new version of the quizzes does not change this: a result names the version it was taken on.
