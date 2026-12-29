# Temporary quiz data

**Everything in this folder is temporary.** It is quiz data the app holds only until the quizzes are uploaded to the
API (`api.mypolitics.pl`). It is not part of the app's code: once the API serves a quiz, its data here is dead, and
#479 deletes this folder together with everything only it needs.

## What is here

| File                         | What it is                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.ts`                   | The only entry. `TEMPORARY_RESULT_MODULE_LISTS` (the result-module lists by quiz slug) and `loadTemporaryMockedQuizzes` (loads the registry below: in a build with `VITE_QUIZ_MOCKS=true` for the mock of whole quizzes, and in every build for the landing pages of the quizzes that are not in the API yet - `getTemporaryQuizSurvey`, #538 - which shows them and starts them in the legacy app)                                                                               |
| `result-modules-<slug>.ts`   | The result-module list of one quiz, each record the body of `POST /v1/survey/{surveyId}/result-sections` plus its `id`                                                                                                                                                                                                                                                                                                                                                            |
| `result-module-orientations-<slug>.ts` | The type and the name of each orientation the list of a quiz points at, so that the list also serves the earlier versions of the quiz, which have the same orientations under other identifiers (`toVersionModules`) |
| `mocked-quizzes.ts`          | `TEMPORARY_MOCKED_QUIZZES`: the quizzes the mock of whole quizzes serves (`src/services/api/utils/mock/`), by slug, each with the loader of its bundle                                                                                                                                                                                                                                                                                                                            |
| `orientation-avatars.ts`     | `TEMPORARY_ORIENTATION_AVATARS`: the avatars the old quizzes get in place of their generic icons (#542), by slug, orientation type and Polish name. The generator writes each into the bundle as the orientation's `avatar` string; an orientation not named keeps its image (logos, photos, the icons of the app's set)                                                                                                                                                          |
| `orientation-images.ts`      | `TEMPORARY_ORIENTATION_IMAGES`: the party logos the quizzes get from the asset library (gi-org-pl/mypolitics-asset-library, #884) in place of the old site's pictures, by slug, orientation type and Polish name. The generator writes the full address of the party's tile (`https://assets.mypolitics.pl/assets/library/<id>.<hash>.<ext>`, a file that never changes) as the orientation's image (`logoUrl`); people, ideologies and parties with no certain match keep theirs |
| `orientation-colors.ts`      | `TEMPORARY_ORIENTATION_COLORS`: the colours, as palette ids, of the orientations the old site gave none (#550) - the ideology flags of 600-pytan and the types of man of test-meskosci - and of every orientation drawn by an avatar in place of the old site's colour (#775), by slug, orientation type and Polish name; logos and photos keep theirs. Also the colours a quiz made as a draft lacks. The generators write each as the orientation's `color`                                                                    |
| `party-tile-colors.ts`       | `TEMPORARY_PARTY_TILE_COLORS`: the background colour of each party tile of the asset library, by asset id, from the library's manifest (`node scripts/quiz-bundles/export-party-colors.mjs`). The generators write it as the colour (`#RRGGBB`) of every orientation whose image is that tile, so a party is the colour of its logo and a party with a tile has no entry in `orientation-colors.ts`                                                                               |
| `orientation-names.ts`       | `TEMPORARY_ORIENTATION_NAMES`: the corrected names of orientations the old site wrote wrongly (lower case in orientacja-seksualna, misspelled in polskie-lata-90 and wyborczy-2023), by slug, orientation type and the old name. The generator writes them first, so the icons, images, colours, avatars and descriptions are given under the corrected name; `legacy-<slug>.json` keeps the old one                                                                              |
| `quiz-descriptions.ts`       | `TEMPORARY_QUIZ_DESCRIPTIONS`: the descriptions the old quizzes lack or get rewritten (#775) - the quiz's own and its orientations', by slug, orientation type and Polish name. The generator writes them in Polish; the app ignores a description that only repeats the name                                                                                                                                                                                                     |
| `quiz-bundle-<slug>.json`    | The upload bundle of a quiz: `{ project, survey, axes, resultSections, tags }`, the create bodies (`quizBundleSchema`). The mock serves those of the quizzes that are not in the API, and every one is what gets uploaded. Generated - do not edit by hand                                                                                                                                                                                                                        |
| `legacy-<slug>.json`         | The old site's data a bundle is made from: `{ quiz, effects }`, the quiz-conversion-bot export and the effects read from the old GraphQL API. An orientation drawn by an icon of the app's set (`ORIENTATION_ICONS`, #775) has the icon's id as its `logoUrl`, in place of the old site's picture - the field the editor saves an icon in; the app draws it on the orientation's colour                                                                                           |
| `draft-<slug>.json`          | The source of a quiz made as a quiz draft, not on the old site (`TEMPORARY_DRAFT_QUIZ_TAGS` in `mocked-quizzes.ts`, the quizzes of the educational section): the file the editor exports a draft to and imports one from. A partner's quiz is its author's export as sent; a quiz of the programme was converted once from the quiz template sheet it was written in. Its bundle is what the editor would send to publish it (`toDraftQuizBundle`)                                |
| `api-<slug>.json`            | The export of a quiz the app takes from the API (`QUIZ_PROJECT_IDS`): its project, its latest survey in every language the project supports and the survey's result sections, as the API sends them (`scripts/quiz-bundles/export-api-quizzes.mjs`, GET requests only)                                                                                                                                                                                                            |
| `quiz-list.json`             | Every quiz with a bundle here as an item of the API's list of quizzes (`GET /v1/survey`), with the tags and the slug it gets once it is uploaded. The mock adds those the API does not have (`withMockQuizList`), and tests take it as the list. Generated: `UPDATE_QUIZ_LIST=true yarn vitest run src/services/api/temporary-quiz-data/quiz-list.test.ts`, then `yarn lint:fix`                                                                                                  |
| `api-quiz-overrides.ts`      | `TEMPORARY_API_QUIZ_OVERRIDES`: what the bundle of a quiz of the API changes over the API's data, by slug - the new names of the identity quiz's compass axes, the corrected name of one of its identities, and its answers whose points go to centralisation                                                                                                                                                                                                                     |
| `*.test.ts`, `*.fixtures.ts` | The tests of the data: the lists against the API's rules and the results they resolve to, every mocked quiz served end to end, the registry against `MOCKED_QUIZ_PROJECT_IDS`, and `imports.test.ts`                                                                                                                                                                                                                                                                              |

| Quiz (slug)                                                                       | In the API                   | Data here                                                                              |
| --------------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------- |
| `qt-2025` (the identity quiz)                                                     | yes, without result sections | its list, its export and its bundle (made from the export, the list and its overrides) |
| `prezydencki2025` (Prezydencki 2025)                                              | yes, without result sections | its list, its export and its bundle                                                    |
| `wyborczy-2023`, `warszawski-radar-wyborczy`, `eurowyborczy-2024`, `polityka-usa` | no                           | its list, its bundle (made from the list and the legacy data) and its legacy data      |
| `2137values`, `600-pytan`, `polskie-lata-90`, `kraje-starozytne`                  | no                           | the same                                                                               |
| `preferencje-muzyczne`, `test-meskosci`, `filozoficzny`                           | no                           | the same                                                                               |
| `orientacja-seksualna` (Orientacja seksualna)                                     | no                           | the same                                                                               |
| `europe`, `local-government`, `history` (the programme's quizzes of /edu)         | no                           | its draft and its bundle (made from the draft), no list: the draft holds its modules   |
| `civil-defence-in-a-crisis`, `witkacy-uncovered`, `small-gesture-big-change`      | no                           | the same (a partner's quizzes of /edu)                                                 |
| `world-leaders`, `do-you-know-poland`, `us-states`                                | no                           | the same (a partner's quizzes of /edu)                                                 |
| `youth-councillor-in-practice`                                                    | no                           | the same (a partner's quiz of /edu)                                                    |

`legacy-600-pytan.json` and `quiz-bundle-600-pytan.json` (625 questions, 209 orientations) are larger than the 1 MiB
Biome formats, so `yarn lint:fix` leaves them as the generator writes them (`JSON.stringify` with two spaces); the test
compares the parsed JSON, so that is enough.

## Rules

- Only the API service (`src/services/api/`) imports this folder, and only through `index.ts`
  (`@/services/api/temporary-quiz-data`). `imports.test.ts` fails otherwise. Tests and fixtures elsewhere may read the
  data; they reach no build.
- What the app keeps for good stays out of this folder: `QUIZ_COMPARE_LABELS` (`src/constants/result-modules.ts`),
  `QUIZ_PROJECT_IDS` and `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`), the mock code
  (`src/services/api/utils/mock/`) and the bundle generator (`src/services/api/utils/quiz-bundle/`).
- A list from the API wins over the list here (`readSurveyResultModules`), so a quiz whose sections are uploaded stops
  using its list at once, before the list is deleted.
- A published quiz of the API wins over the mocked quiz at the same slug (`createMockAdapter`), so a quiz that is
  imported and has its slug stops using its bundle at once, before the bundle is deleted. A result taken on the mock
  keeps the mock's identifiers and stays readable in the browser it was taken in.

## Regenerating a bundle

```sh
UPDATE_QUIZ_BUNDLES=true yarn vitest run src/services/api/utils/quiz-bundle/toQuizBundle.test.ts
yarn lint:fix
```

The first command writes `quiz-bundle-<slug>.json` for every quiz in `TEMPORARY_MOCKED_QUIZZES`, from
`legacy-<slug>.json` with its corrected names in `orientation-names.ts` (applied first), the quiz's list, its avatars in `orientation-avatars.ts` (written with `toAvatarString`), its party logos in `orientation-images.ts` (written as their addresses) and its colours in
`orientation-colors.ts` (written as palette ids) and its descriptions in `quiz-descriptions.ts`; a corrected name, an avatar, a logo, a colour or a description for a name the quiz does not have throws, and so does a logo that is not a file of the library. The second formats the bundles. Without the variable the same test fails
when a committed bundle is not what its sources give, so a list changed without regenerating its bundle fails CI.

Every bundle in the folder, whatever its source, also passes `quiz-bundles.test.ts`: it is what the API takes, its
identifiers are unique in it and across the bundles, everything it points at is in it, every image is an icon id of the
set or a file on `files.mypolitics.pl`, and every text is in every language the quiz supports. The generator writes the
images of the old site on the own host. Whether those files answer needs the network, so it is a script:

```sh
node scripts/quiz-bundles/check-bundle-images.mjs
```

To add a mocked quiz: its `legacy-<slug>.json`, its `result-modules-<slug>.ts` (registered in
`TEMPORARY_RESULT_MODULE_LISTS`), its entry in `TEMPORARY_MOCKED_QUIZZES` and in `MOCKED_QUIZ_PROJECT_IDS`, its name
in `QUIZ_COMPARE_LABELS` (when its list has a header), an empty `quiz-bundle-<slug>.json`, then the commands above.

### A quiz made as a draft

The quizzes of the educational section were made in the editor or in the quiz template sheet, not on the old site. Each
is kept as its draft file, and its bundle is made from it:

```sh
UPDATE_QUIZ_BUNDLES=true yarn vitest run src/services/api/utils/quiz-bundle/toDraftQuizBundle.test.ts
yarn lint:fix
```

`toDraftQuizBundle` sends the draft through the editor's own publication (`toSurveyPayload`), so the quiz reads back as
its author made it, and gives each question an identifier made from the draft's that the mock can make answer
identifiers from. The topics the bundle carries are in `TEMPORARY_DRAFT_QUIZ_TAGS`, the colours its draft does not give
in `orientation-colors.ts`; the identifier the mock makes the
survey and project identifiers from (`legacySurveyId`) is the first 24 digits of the draft's. To add one: its
`draft-<slug>.json`, its entries in `TEMPORARY_MOCKED_QUIZZES`, `TEMPORARY_DRAFT_QUIZ_TAGS` and
`MOCKED_QUIZ_PROJECT_IDS`, an empty `quiz-bundle-<slug>.json`, then the commands above. Once the API takes drafts, a
draft file is imported in the editor and sent for review like any other.

`TEMPORARY_DRAFT_QUIZ_TAGS` also holds the tag of the programme that paid for a quiz, which closes the quiz's page with
its marking. A quiz of the educational section needs one (`funding-fm`), or `mocked-quizzes.test.ts` fails.

### A quiz of the API

The app still reads `qt-2025` and `prezydencki2025` from the API; their bundles are what the migration uploads. To
refresh them after a change in the API:

```sh
node scripts/quiz-bundles/export-api-quizzes.mjs
UPDATE_QUIZ_BUNDLES=true yarn vitest run src/services/api/utils/quiz-bundle/toApiQuizBundle.test.ts
yarn lint:fix
```

`toApiQuizBundle` keeps the API's identifiers of the orientations, categories, questions and axes and its texts as they
are (packed JSON included), writes every image on the app's own host and every old icon of the identity quiz as its icon
id (`LEGACY_ORIENTATION_ICONS`), writes the party logos of `orientation-images.ts` as their addresses, renames the axes `api-quiz-overrides.ts` names, moves the points of the answers it lists to another orientation, and takes the quiz's list as its result
sections. Without the variable the test fails when a committed bundle is not what its export, list and overrides give.

## Uploading

`scripts/quiz-bundles/migrate-bundles.mjs` makes these calls. Without `--apply` it is a dry run: it prints every call
for every bundle, checks each body against the live OpenAPI description (`/api-json`) and the API's state with GET
requests only, and writes nothing. The steps below are what it does for a quiz that is not in the API; a quiz the app
reads from the API (an `api-<slug>.json` beside its bundle) becomes a new version of its live survey instead
(`POST /survey/{id}/edit`, which needs the survey's owner), with the bundle's changes made on that draft.

```sh
node scripts/quiz-bundles/migrate-bundles.mjs --owner-account <accountId> # dry run, every bundle
```

`--apply`, the run that writes, is disabled until [#895](https://github.com/gi-org-pl/mypolitics-app/issues/895) is done
(resuming a failed run, unit tests of the planning logic): until then it stops with an error before any request. Once
enabled, it takes explicit slugs and a token in `MYPOLITICS_API_TOKEN`.

Steps 1, 2 and 5 need an admin; step 4 needs the owner of a draft or an admin; publication needs a reviewer.

### A quiz that is not in the API (a bundle)

1. `POST /api/v1/project` with `bundle.project`; it returns the project id.
2. `POST /api/v1/survey` with `{ ...bundle.survey, projectId }`. The API makes the survey id and the answer ids; it
   keeps the orientation, category and question ids of the bundle, and an orientation's `avatar` string as it is (the
   API takes the field on create since its migration `20261204120000_add_avatar_to_orientation`).
3. `POST /api/v1/survey/{surveyId}/axis` once for each `bundle.axes[i]`, with its `id`. This needs
   gi-org-pl/mypolitics-survey-producer-api#488: without it the API refuses the `id` field.
4. `POST /api/v1/survey/{surveyId}/result-sections` once for each `bundle.resultSections[i]`, in order.
5. `PATCH /api/v1/project/{projectId}` with `{ "latestSurveyId": surveyId }`.

Then put the new project id in `QUIZ_PROJECT_IDS` (`src/constants/survey.ts`), and delete the quiz's entries in
`MOCKED_QUIZ_PROJECT_IDS` and `TEMPORARY_MOCKED_QUIZZES` and its files here. Before uploading Wyborczy 2023 or
Warszawski Radar Wyborczy 2024, decide whether to reuse the projects the API already has for them (skip step 1) - see
the open points of #505.

### A quiz that is in the API (a list only)

Step 4 alone: each record of `result-modules-<slug>.ts`, in order, without its `id` (the API gives the id), to the
project's latest survey (`GET /api/v1/project/{projectId}`, `latestSurveyId`; the project ids are in
`QUIZ_PROJECT_IDS`). Then check that `GET /api/v1/survey/{surveyId}/result-sections?lang=pl` returns the list, and
delete the quiz's file and its entry in `TEMPORARY_RESULT_MODULE_LISTS`.

## Removal (#479)

Delete this folder once every quiz in it is in the API, then remove what only it needed: the own-list fallback
(`src/services/api/utils/result-module/getOwnResultModules.ts` and its use), the landing pages' reading of the data
(`src/services/api/client/getTemporaryQuizSurvey.ts`, `src/utils/survey/useTemporarySurvey.ts` and their use in
`useQuizLanding`), the mock of whole quizzes (the mock
branch of `src/services/api/client/apiClient.ts`, `src/services/api/utils/mock/`, `MOCKED_QUIZ_PROJECT_IDS`,
`VITE_QUIZ_MOCKS`), the bundle generator (`src/services/api/utils/quiz-bundle/`, `quizBundleSchema`), and the tests and
fixtures outside the folder that read the data.
