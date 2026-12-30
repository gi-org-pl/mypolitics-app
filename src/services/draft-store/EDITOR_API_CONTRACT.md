# Editor <-> API contract protocol

What the quiz editor defines (the quiz draft, `src/services/draft-store/schemas/quizDraft.ts` and the key
tables `QUIZ_DRAFT_KEYS` in `src/constants/quiz-draft.ts`) against what the quiz API
(`gi-org-pl/mypolitics-survey-producer-api`) can hold, field by field: what the editor sends on publish,
what the import reads back, what is lost or bent on the way, and what fixes it.

- App: `main` at `9e37f900`. Publish: `src/services/draft-store/utils/api-publish/*` and
  `api-remote/*`; import: `api-import/*` and the app's reading of a survey (`src/services/api/utils/survey/*`,
  `src/services/api/utils/orientation/toQuizOrientation.ts`); new versions: `api-version/*`.
- API: `main` at `96fce65` (version 4.71.1, the version running on `api.mypolitics.pl` on 2026-12-14). Request
  DTOs in `src/modules/survey/infra/http/request/*`, models in `src/modules/survey/model/*.model.ts`, responses
  in `src/modules/survey/infra/http/response/*`, result section rules in `model/result-section-schema/*`, and the
  live OpenAPI document (`/api-json`).
- The read side (survey list, project, stats, results, behaviour of the endpoints) is in issue #935. This file
  covers what the editor writes and imports.

## Status after API 4.78.1 (2026-12-21)

The API took fields of their own rather than the key/value lists of proposal 3: orientation `type` with nine
values (`PERSON`, `VALUE`, `STYLE`, `PLACE`, `OTHER` added), `longDescription`, `slogan`, `website` (https only),
`isHidden`, `isOfficial`; category `isHidden`; axis translated `name`, `categoryId`, `isMain`; answer `type` (a step
of the scale or `CUSTOM`). Since #959 the editor writes them and the app reads them first, with the packed JSON of
quizzes published before as the legacy read path. Still packed, because no field holds them and the editor does not
edit them: the masculine and feminine forms of an orientation's name and image, in `generalName`. A text the API
requires and the draft does not have yet (an axis or a category not named) goes as `{}`, which the app reads as no
text. The sections below describe app `9e37f900` and API `96fce65`, before that change.

## Summary

- **Every quiz with an orientation image, image forms or icon is refused today.** The editor sends orientation
  `logoUrl` as a translated object (`{"pl": "...", "en": "..."}`); the API types it as a plain string
  (`@IsString()`) and answers 400. The refusal comes on the first request (`POST /v1/survey`), so nothing of the
  quiz is created. In the round trip below this hit 208 of 620 request bodies and all four test quizzes.
- **423 editor fields travel as stringified JSON inside another API string** (orientation `generalName`,
  `description` and `logoUrl`, category `name`, axis `name`). They survive a round trip only because the app's
  reader unpacks them again. For the API they are opaque text: it cannot validate, search or show them, and
  every other client sees JSON where a name should be.
- **141 fields are lost and 137 are bent in a round trip** of four quizzes (10 686 fields compared), even if
  the `logoUrl` refusal is set aside. The losses: the orientation icon, image and image forms (no field that
  takes them), the avatar (the API has `avatar`, the editor keeps it local), the orientation kinds the API has no
  type for, the official marks, the quiz `algorithm` and `official`, the header's `label.compare`, axis texts in
  other languages, and the scale step of an answer in a question that is not a scale. The bending: an answer's
  own label is replaced by the standard wording of its step, effects of one answer with different weights get
  one weight. On top of that 108 fields come back that were not there: a missing translation filled with the
  default language, a fallback colour, an empty description filled with the name.
- The API's OpenAPI document itself misleads: `logoUrl`, `imageUrl`, `avatar` and `color` show as `object`
  (a `string | null` property without an explicit Swagger type), the survey's `categories` show as
  `OptimizedCategory` (id and weight) while the validator wants `name` too, and the survey response omits the
  `axis` list it sends.

The fix in short: the app sends exactly what the API types (a URL in `logoUrl`, the avatar string in `avatar`,
which also carries an icon of the app's set as its own kind - no new field), and the API gets two key/value lists
on orientations, categories and axes
(`config` and `copies`, the shape result sections already have) that hold every editor key the API has no use
for. Names and descriptions become plain translated texts again. Details in "Proposed API changes".

## Round trip

Four drafts: the editor's sample quiz (`createReadySampleQuiz`) with every orientation, category, axis, answer
and module key filled at least once and an English translation of part of it, and three quiz bundles read the
way the editor imports them (`qt-2025` - 58 orientations, compass axes and every module type;
`prezydencki2025` - candidates with photos and for/against answers; `wyborczy-2023` - parties with logos and
icons). For each draft:

1. `toSurveyPayload` builds the payload, and the request bodies the editor sends were written out as the remote
   sends them: `POST /v1/survey` (with categories, orientations and questions), `PATCH /v1/survey/{id}`, `POST`
   and `PUT` of every category and orientation, `POST` of every question, axis and result section.
2. Every body was validated with the API's own request classes (`CreateSurveyRequest`, `UpdateSurveyRequest`,
   `AddOrientationRequest`, `UpdateOrientationRequest`, `AddCategoryRequest`, `UpdateCategoryRequest`,
   `AddQuestionRequest`, `CreateAxisRequest`, `CreateResultSectionRequest`) run through class-transformer and
   class-validator with `whitelist` and `forbidNonWhitelisted`, as the API's global `ValidationPipe` does, plus
   the result section rules (`RESULT_SECTION_SCHEMAS`, `CONFIG_KEY_RULES`).
3. The API's answers were built from what it stores, in each language, the way its response mappers translate
   (`useLanguageOrDefault` for names and texts, `useLanguage` for explanations, copies of a section only in their
   own language). A field the API refuses by type was stored as null.
4. The app's import (`readSurveyFromApi` over the app's own `readSurvey`) read those answers back, and the result
   was compared with the original draft key by key. A key at its default value counts as absent on both sides.

| Draft           | Requests | Refused by the API | Fields     | Same       | Lost    | Bent    | Added on the way back |
| --------------- | -------- | ------------------ | ---------- | ---------- | ------- | ------- | --------------------- |
| sample (pl, en) | 65       | 5                  | 285        | 245        | 15      | 25      | 61                    |
| qt-2025         | 253      | 117                | 4 816      | 4 742      | 74      | 0       | 37                    |
| prezydencki2025 | 141      | 47                 | 3 535      | 3 391      | 32      | 112     | 10                    |
| wyborczy-2023   | 161      | 39                 | 2 050      | 2 030      | 20      | 0       | 0                     |
| **total**       | **620**  | **208**            | **10 686** | **10 408** | **141** | **137** | **108**               |

- Every refusal was `logoUrl must be a string`, on orientations, in all three kinds of request. No other field
  of the payload broke a DTO or a result section rule.
- Lost: icons 46 (`fa-*`, `mp-*`), images 41, image forms 32 (16 pairs), official marks 9, the quiz's `official`
  4, avatar keys 4, answer steps 3, a name beside its forms 1, the header's `label.compare` 1.
- Bent: answer labels replaced by the wording of their step 132, orientation kinds turned into `idea` 2, an
  effect weight 1, an axis name in another language replaced by the default language's 1, a one-language module
  title turned from a per-language value into a plain one 1 (the same text).
- Added: translations filled with the default language's text 59, an empty axis description filled with the
  axis name 2, a fallback colour for orientations without one 47.
- Run on app `9e37f900` and API `96fce65`. The script is a throwaway Vitest file plus a
  ts-node runner of the API's DTO classes; neither is committed (see "Open points").

## 1. Stringified JSON in a string field

Every place where the editor packs several of its fields into one API string as JSON. The app's reader keeps a
legacy path that unpacks them (`packedTextSchema`), which old quizzes need either way.

| API field                 | Type in the API            | What the editor packs into it                                                                                                                 | What it should be                                                                                                            |
| ------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| orientation `generalName` | translated text            | per language: `{name, m, f, slogan, websiteUrl, isHidden, isOfficial, kind}` - the website, the marks and the kind repeated in every language | `generalName`: the name only. `copies`: `name.m`, `name.f`, `slogan`. `config`: `website`, `hidden`, `official`, `kind`      |
| orientation `description` | translated text            | per language: `{short, long}`; `short` falls back to the name because the API wants a description                                             | `description`: the short description, plain. `copies`: `fullDescription`                                                     |
| orientation `logoUrl`     | string, not translated     | sent as a translated object holding one of: an image address, an icon id of the app's set (`fa-*`, `mp-*`), or `{"m": url, "f": url}` as JSON | `logoUrl`: an https address of an image, nothing else. The icon: in `avatar` (see below). `config`: `image.m`, `image.f`     |
| category `name`           | translated text            | per language: `{name, isHidden}`                                                                                                              | `name`: plain. `config`: `hidden`                                                                                            |
| axis `name`               | plain string, one language | `{name, category, isMain}` in the default language; the category goes by its name                                                             | `name`: plain (or `copies` per language, see axes). `categoryId`: a real reference the API keeps true. `config`: `groupLead` |

Values encoded in text rather than JSON:

| Where                | What                                                                                                                                                                                                | What it should be                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| answer `text`        | in a scale question the step is carried only by the wording (`readAnswerText`): the author's own label is replaced by the step's standard wording so the app can recognise the step on the way back | answer `config`: `step` (or a `step` field), and `text` stays the author's label                            |
| orientation `type`   | a kind the API has no type for (`value`, `style`, `character`, `place`, `other`) goes as `IDEOLOGY`, the real kind packed in `generalName.kind`; the reader ignores that key, so the kind is lost   | `config`: `kind` (or new `OrientationType` values, see section 2)                                           |
| survey `description` | an empty description is sent as the title; the import drops a description equal to the title                                                                                                        | the API accepts an empty description, or the app keeps the rule (low value, no data lost)                   |
| axis `description`   | an empty description is sent as the name, and comes back as a description                                                                                                                           | the API accepts an empty description                                                                        |
| orientation `color`  | an orientation without a colour is sent white, which the app reads back as no colour                                                                                                                | the API accepts no colour (the model already types `color` as string or null, but marks it `@IsNotEmpty()`) |

## 2. Enums

| Enum                 | Editor                                                                                                                                                                   | API                                                     | Effect in the API                                                                                                                                                               | Proposal                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| orientation kind     | 9 kinds (`ORIENTATION_KINDS`): organisation, idea, identity, value, style, character, place, pole, other                                                                 | `OrientationType`: PARTY, IDENTITY, IDEOLOGY, COMPASS   | none: the calculator gets orientations by id only (`OptimizedOrientation`), nothing branches on the type                                                                        | the kind is the editor's (a row of its table, never a code path): carry it in `config` `kind` and keep `type` as the coarse group (organisation -> PARTY, idea -> IDEOLOGY, identity -> IDENTITY, pole -> COMPASS, others -> IDEOLOGY). Alternative: add VALUE, STYLE, CHARACTER, PLACE, OTHER to `OrientationType` (one migration of `ALTER TYPE ... ADD VALUE`, no data change), at the price of an API release for every new kind     |
| axis type            | regular, compass_x, compass_y                                                                                                                                            | `AxisType`: axis, compass_x_axis, compass_y_axis        | stored, echoed                                                                                                                                                                  | 1:1, no change. The OpenAPI document shows `type: string` without the enum (add `enum: AxisType` to the Swagger property)                                                                                                                                                                                                                                                                                                                |
| answer type          | none in the editor: the question kind is `single`, and `answerType` is derived - `AGREE_OR_DISAGREE` when every answer has a step, else `ONE_OF_MANY`                    | `AnswerType`: ONE_OF_MANY, AGREE_OR_DISAGREE            | none: stored and echoed only; result validation does not read it and the calculator message has no answer type (`OptimizedQuestion`: id, answers with id, orientations, weight) | it matters only in the app, which reads an answer's step from its text only in an `AGREE_OR_DISAGREE` question (`getAnswerKind`, the answer scale on the results, `isOnScale`). Store the step on the answer (`config` `step`); `answerType` can then stay derived, or be dropped later in a major version                                                                                                                               |
| question kind        | `single` only (`QUESTION_KINDS`)                                                                                                                                         | none                                                    | -                                                                                                                                                                               | none needed now; a second kind would go into question `config`                                                                                                                                                                                                                                                                                                                                                                           |
| answer step          | agree_strongly, agree, disagree, disagree_strongly (`ANSWER_STEPS`)                                                                                                      | none                                                    | -                                                                                                                                                                               | answer `config` `step` (see above)                                                                                                                                                                                                                                                                                                                                                                                                       |
| result module type   | 8 types (`RESULT_MODULE_TYPES`)                                                                                                                                          | 8 schemas + `any` (debug)                               | validated per type                                                                                                                                                              | match                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| module config values | `lowMatch` (no_match, closest, named), `groupBy` (none, category), `selection` (all, linked_to_leader), `marker` (0-100 or `none`), `visibleRows` (>= 1), corner colours | the same rules in `CONFIG_KEY_RULES`                    | validated                                                                                                                                                                       | match. Colours: the editor accepts palette ids and 3-digit hex, the API only `#RRGGBB`; the app converts (`toApiColor`), purely a transport mapping. `axisScale` (proportional, separate) of the modules with two-sided axes is not in the API's rules yet, so the app drops it (`toSectionRequest`). `lowMatch` `closest` is the default of the app and unknown to the API: a published section leaves the key out (`toSectionRequest`) |
| module copy keys     | header: `label.link`, `label.lowMatch`, `label.compare`                                                                                                                  | header: `label.link`, `label.lowMatch`                  | an unknown copy key is a 422                                                                                                                                                    | add `label.compare` to `HEADER_SCHEMA` copies (one line and a scenario). Until then the app drops it (`toSectionRequest`)                                                                                                                                                                                                                                                                                                                |
| module column        | start, end                                                                                                                                                               | free string (1-64)                                      | stored                                                                                                                                                                          | match; the API could list the two values                                                                                                                                                                                                                                                                                                                                                                                                 |
| quiz status          | draft, in_review, approved in the draft; the publication link adds back_for_fixes, replaced, rejected, removed                                                           | `SurveyStatus`: 7 values                                | review flow                                                                                                                                                                     | mapped (`PUBLICATION_STATUSES_BY_API_STATUS`), no change                                                                                                                                                                                                                                                                                                                                                                                 |
| survey type          | `official` (boolean, quiz config)                                                                                                                                        | `SurveyType`: OFFICIAL, COMMUNITY (OFFICIAL admin only) | official quizzes are listed and read differently                                                                                                                                | the editor always sends COMMUNITY, so `official` is lost even for an admin; send OFFICIAL from an admin session when the key is set (app-side)                                                                                                                                                                                                                                                                                           |
| languages            | any code of 2+ letters; the editor offers pl, en, uk, ru                                                                                                                 | `Language`: pl, en, ru, ua                              | a survey refuses a language outside its list                                                                                                                                    | publish maps `uk` -> `ua` and refuses others; the import keeps `ua` (issue #935, A3)                                                                                                                                                                                                                                                                                                                                                     |

Enum changes that are straightforward for an API pull request: `label.compare` in the header schema; the
Swagger enum of the axis `type`; and, if the owner prefers it to `config` `kind`, the five new `OrientationType`
values with their migration.

## 3. Entity by entity

Columns: the editor field (key of `QUIZ_DRAFT_KEYS` or field of the draft), the API field, whether the types
match, what publish does today, what the import does, and the fix (app = this repository, API = an API change).

### Quiz (survey)

| Editor                                              | API                                     | Types                    | Publish today                                                                                                         | Import                                        | Fix                                                                      |
| --------------------------------------------------- | --------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| `title` (copies, <= 120)                            | `title` translated                      | match                    | sent, every language filled from the default one                                                                      | read                                          | -                                                                        |
| `description` (copies, markdown)                    | `description` translated, required      | match                    | sent; empty -> the title                                                                                              | read; equal to the title -> dropped           | optional: API accepts empty                                              |
| `image.logo` (asset id)                             | `logoUrl` string                        | match (URL)              | sent only for an https asset and only from an admin session (`withoutImages` for creators); a local image is not sent | an https address becomes an asset of size 1x1 | API: validate as https URL; app: upload path for creators (out of scope) |
| `image.banner` (asset id)                           | `imageUrl` string                       | match (URL)              | as the logo                                                                                                           | as the logo                                   | as the logo                                                              |
| `averageFinishTime` (number)                        | `averageFinishTime` number              | match                    | rounded to whole minutes; estimated from the questions when absent                                                    | read; an estimate becomes an explicit value   | -                                                                        |
| `algorithm` (text)                                  | `algorithm` string                      | match                    | **not sent**: `CreateSurveyRequest` does not take it and the editor's `PATCH` leaves it out                           | read                                          | app: send it in `PATCH`; API: take it on create                          |
| `official` (boolean)                                | `type` OFFICIAL/COMMUNITY               | different shape          | **lost**: always COMMUNITY                                                                                            | read from `type`                              | app: OFFICIAL from an admin session                                      |
| languages `default`, `supported`                    | `defaultLanguage`, `supportedLanguages` | codes differ (`uk`/`ua`) | mapped; another language refuses the whole payload                                                                    | kept as the API's codes                       | app: map `ua` -> `uk` on import (#935 A3)                                |
| `id`, `revision`, `status`, `review`, `source`      | -                                       | -                        | local to the draft; the publication link keeps the API ids                                                            | -                                             | -                                                                        |
| tags, special tags (featured, listing, hero), slugs | `PUT .../tags`, `PUT .../slugs`         | -                        | not edited by the editor (a reviewer sets them)                                                                       | not read                                      | none for the editor                                                      |

### Orientation

| Editor                                                                                              | API                                | Types                                             | Publish today                                                           | Import                                                               | Fix                                                                                          |
| --------------------------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `kind`                                                                                              | `type` enum                        | 4 of 9                                            | other kinds -> IDEOLOGY + `kind` in `generalName` JSON                  | the packed kind is not read: lost                                    | API: `config` `kind` (or new enum values)                                                    |
| `name` (copies)                                                                                     | `generalName` translated           | match                                             | packed as JSON with the forms and marks                                 | unpacked; dropped when forms exist                                   | API: plain `generalName`, forms in `copies`                                                  |
| `name.m`, `name.f`                                                                                  | none                               | -                                                 | packed in `generalName`                                                 | unpacked                                                             | API: `copies`                                                                                |
| `description`                                                                                       | `description` translated, required | match                                             | packed `{short}`; empty -> the name                                     | unpacked                                                             | API: plain `description`                                                                     |
| `fullDescription`                                                                                   | none                               | -                                                 | packed `{long}` in `description`                                        | unpacked                                                             | API: `copies`                                                                                |
| `slogan`                                                                                            | none                               | -                                                 | packed in `generalName`                                                 | unpacked                                                             | API: `copies`                                                                                |
| `explanation`                                                                                       | `explanation` translated           | match                                             | sent                                                                    | read (`useLanguage`: no fallback, but every language is sent filled) | -                                                                                            |
| `color`                                                                                             | `color` string, required           | match after `toApiColor`                          | palette id -> hex; none -> white                                        | read; white is no colour                                             | API: allow none                                                                              |
| `website`                                                                                           | none                               | -                                                 | packed in `generalName` (in every language)                             | unpacked                                                             | API: `config`                                                                                |
| `avatar.style`, `avatar.symbol`, `avatar.emoji`, `avatar.preset`, `avatar.part.*`, `avatar.color.*` | `avatar` string <= 255             | the app's avatar string (`readAvatarString`) fits | **not sent** ("the avatar stays local")                                 | read when present                                                    | app: send the avatar string (app pull request)                                               |
| `image`                                                                                             | `logoUrl` string                   | **mismatch**: sent as translated object           | refused (400)                                                           | an icon id or address in `logoUrl` is read as icon or image          | app: plain string, real images only                                                          |
| `icon`                                                                                              | none                               | -                                                 | sent as an id in `logoUrl`; not sent when the orientation has an avatar | read from `logoUrl`                                                  | app: send it in `avatar` as the icon kind (no API change); keep the legacy read of `logoUrl` |
| `image.m`, `image.f`                                                                                | none                               | -                                                 | packed `{m, f}` JSON in `logoUrl` (refused with it)                     | unpacked                                                             | API: `config`                                                                                |
| `hidden`                                                                                            | none                               | -                                                 | packed `isHidden` in `generalName`                                      | unpacked                                                             | API: `config`                                                                                |
| `official`                                                                                          | none                               | -                                                 | packed `isOfficial` in `generalName`                                    | read only for an OFFICIAL quiz, so lost for every editor quiz        | API: `config`; app: read it for every quiz                                                   |
| `linkedOrientationIds`                                                                              | `linkedOrientations`               | match                                             | sent (new ones linked after all exist)                                  | read                                                                 | -                                                                                            |
| `position`                                                                                          | order of the requests              | -                                                 | order                                                                   | order                                                                | -                                                                                            |

### Category

| Editor                   | API               | Types | Publish today                                                                      | Import   | Fix               |
| ------------------------ | ----------------- | ----- | ---------------------------------------------------------------------------------- | -------- | ----------------- |
| `name`                   | `name` translated | match | packed `{name, isHidden}`                                                          | unpacked | API: plain `name` |
| `importance`             | `weight` number   | match | sent                                                                               | read     | -                 |
| `hidden`                 | none              | -     | packed in `name`                                                                   | unpacked | API: `config`     |
| a quiz with one category | -                 | -     | sends no category (the API refuses exactly one); questions and axes then name none | -        | -                 |

### Question

| Editor            | API                      | Types | Publish today                                         | Import      | Fix |
| ----------------- | ------------------------ | ----- | ----------------------------------------------------- | ----------- | --- |
| `text`            | `text` translated        | match | sent                                                  | read        | -   |
| `explanation`     | `explanation` translated | match | sent when set                                         | read        | -   |
| `categoryId`      | `categoryId`             | match | sent (none with a single category)                    | read        | -   |
| `kind` (`single`) | none                     | -     | `answerType` derived                                  | `single`    | -   |
| id                | `id`                     | -     | a new id on every change (the API's `PUT` demands it) | API id kept | -   |

### Answer

| Editor                                | API                             | Types              | Publish today                                               | Import                                                                         | Fix                                                                                  |
| ------------------------------------- | ------------------------------- | ------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `text`                                | `text` translated               | match              | in a scale question replaced by the step's wording          | read                                                                           | API: answer `config` `step`; app: send the author's label                            |
| `step`                                | none                            | -                  | carried only by the wording, only in a scale question       | read back from the wording in an AGREE_OR_DISAGREE question; lost in any other | API: answer `config`                                                                 |
| `weight`                              | `weight` number > 0             | match              | one weight per answer (`getAnswerWeight`)                   | on the answer and on every effect                                              | -                                                                                    |
| `effects` (orientation + weight each) | `orientationIds` + one `weight` | one weight for all | effects with different weights of one answer get one weight | each effect gets the answer's weight                                           | API: per-orientation weights would need the calculator (agree with its owners first) |

The API stores no order of the answers, so it can return them in another order than they were sent in
(gi-org-pl/mypolitics-survey-producer-api#588). A send reads the copy back before the review and writes over each
question whose custom answers came back out of order (`restoreAnswerOrder`). A save does not. Once the API keeps the
order, there is nothing left to write over, and the read can go.

### Axis

| Editor                        | API                                                        | Types             | Publish today                                       | Import                                                                | Fix                                                   |
| ----------------------------- | ---------------------------------------------------------- | ----------------- | --------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------- |
| `name` (copies, per language) | `name` plain string                                        | one language only | default language, packed `{name, category, isMain}` | unpacked; other languages lost (the default text comes back for each) | API: `copies` (translated)                            |
| `description`                 | `description` plain string, required                       | one language only | default language; empty -> the name                 | read                                                                  | API: `copies`, allow empty                            |
| `categoryId`                  | none                                                       | -                 | packed as the category's name                       | matched by name (ambiguous with two equal names)                      | API: `categoryId`, kept true like question categories |
| `groupLead`                   | none                                                       | -                 | packed `isMain`                                     | unpacked                                                              | API: `config`                                         |
| `kind`                        | `type`                                                     | match             | mapped                                              | mapped                                                                | -                                                     |
| `sides.start`, `sides.end`    | `negativeOrientations`, `positiveOrientations` (non-empty) | match             | sent                                                | read                                                                  | -                                                     |

### Result module (section)

| Editor                      | API                    | Types             | Publish today                                                    | Import                           | Fix              |
| --------------------------- | ---------------------- | ----------------- | ---------------------------------------------------------------- | -------------------------------- | ---------------- |
| `type`                      | `type`                 | match (8 + `any`) | sent                                                             | read                             | -                |
| `column`                    | `column`               | match             | sent                                                             | read                             | -                |
| `orientationIds`, `axisIds` | same                   | match             | sent                                                             | read                             | -                |
| `values` (config kinds)     | `config`               | match             | sent; a colour the API cannot take is left out                   | read                             | -                |
| `values` (text kinds)       | `copies` translated    | match             | every language filled from the default one; empty texts left out | read per language                | -                |
| header `label.compare`      | not in `HEADER_SCHEMA` | -                 | dropped                                                          | the quiz shows the app's default | API: add the key |
| `position`                  | `position`             | match             | index in the draft                                               | order                            | -                |

### Assets

Only the quiz's logo and banner are assets of the draft, and only an https asset is sent (an admin's send).
Orientation images are addresses in `config`, not assets. A picture still in the browser store is never sent;
the upload path for creators is outside this protocol.

### Status and versions

The editor's publish writes a new survey (`writeSurveyCopy`) or brings a draft copy up to date
(`updateSurveyCopy`), then moves it to READY_FOR_REVIEW. A new version of a published quiz (`publishVersion`) is
started on the API (`POST /v1/survey/{id}/edit`, a server-side copy) and then brought to the draft with the same
writes, so the same `logoUrl` refusal stops it at the first changed orientation with an image.

The API takes at most 1 MB in one request. A new survey with more questions than fit (`splitQuestionsBySize`) is
created with the ones that do, and the others follow one by one, in order (`POST /v1/survey/{id}/questions`).

A published quiz the API holds no result sections of is read with the app's own list of them. A new version of it gets
all its sections as new ones: only the ids the API itself lists for the version are written over or removed
(`withStoredSections`), because the API answers 404 to any other.

### Drafts kept on the account (API #559)

Since the API takes an incomplete draft (API #562), a creator's draft is written to the account as it is edited
(`DraftRemote.save`, driven by `syncToAccount`): the same payload and the same writes as a send, without the status
change. The fields above travel exactly as they do on a send; only the texts the API takes no empty value for are held
back while they are empty (`toSavablePayload`): a draft without a title is not written until it has one, a title
cleared later keeps the one the account has, and a question whose text or an answer's text is empty keeps the version
the account has, or waits until it is filled. The link of such a copy is `isPartial`: the account lacks something of the
draft, so opening the draft never takes the account's version over it. An admin's session writes nothing until it
sends. A link keeps the account that wrote the copy (`accountId`), and another creator signed in on the same browser
writes nothing of that quiz.

The API has no revision or time of the last change of a survey, so another device's change of the copy is found by a
fingerprint of what `GET /v1/survey/{id}` and its result sections answer in the default language (content fields
only, `COPY_CONTENT_KEYS`), read after each write and compared before the next one, a save or a send. What it does
not see: a change made between a write and the read after it, a change of a text in another language only, and a copy
whose fingerprint could not be read after the last write (the next write goes ahead).

A write that breaks off half way leaves the copy between two contents. Its link then remembers what was being written
(`attempt`) and the fingerprint read right after the break, and the next write first reads the copy back
(`resumeSurveyCopy`) and brings that same survey up to date. It does so only when the copy is this device's own: its
fingerprint is still the known one, or its content is what the broken write was sending. Any other copy may hold
another device's change: the author is asked, as with any conflict, and nothing is written or deleted. A new survey
that was never whole and cannot be told to be this device's own is given up instead: the next write makes another, and
the one left behind is deleted only while its fingerprint is the known one. A copy the read finds gone (`404`, which
the API answers only for a survey that does not exist) has nothing to go on from either, so the next write makes a new
survey; any other failure keeps the copy and what was being written.

A page that is closed or reloaded cannot store that link any more, so the link of a new survey is stored as soon as the
API has made it, with its `attempt` and no fingerprint. The next write goes on from the part that was written. The link
of a copy that is updated is stored with the `attempt` before the first request, so a copy that turns out to hold all
of it is not taken for another device's change; one left with only some of it is, and the author is asked.

`PUT /v1/survey/{id}/status` to READY_FOR_REVIEW answers `422` with `context.problems: [{ code, path }]` when the
survey is incomplete. The editor turns each path's API id back into the draft's id through the copy's link
(`toDraftReviewProblems`) and lists the problems in the editor's to-do list.

## Proposed API changes

These are proposals for the owner and the API owner to decide on. Draft pull requests exist only as a
reference of what each change costs; they are on hold and will be reworked to whatever is decided.

1. **The icon goes in `avatar`, no new field.** `avatar` (VARCHAR(255), API #452) holds the app's avatar
   string, `<version>;<kind>(;<key>:<value>)*` with every part a number, defined by one append-only registry
   (`src/constants/avatar/avatarRegistry.ts`): kind 1 an emoji, kind 2 a figure or silhouette, kind 3 an emblem.
   The icon of an orientation becomes **kind 4**, with one key: `1;4;1:<n>`, where `n` numbers the icon in the
   same list as the emblem's symbol (the icons of the app's set were appended to it in #874), so a new icon is
   appended once and serves both. The longest such string is under 12 characters. `avatar` then says how the
   orientation is drawn - emoji, figure, emblem or icon - and `logoUrl` is only a real image. The API stores the
   string as it is; nothing changes on its side. Quizzes published before keep their icon ids in `logoUrl`, and
   the app still reads them there.
2. **`logoUrl` as an https link only**, and explicit OpenAPI types (`string`, nullable) for `logoUrl`, `avatar`
   and the survey's images. Reference draft (on hold): gi-org-pl/mypolitics-survey-producer-api#561, which also
   adds the five `OrientationType` values (the enum option of section 2).
3. **Key/value lists:** `config` (`[{key, value: string | number | boolean}]`) and `copies`
   (`[{key, value: translated text}]`) on orientations, categories and axes - the shape result sections already
   use - carrying the editor's own keys: `name.m`, `name.f`, `slogan`, `fullDescription`, `website`, `hidden`,
   `official`, `kind`, `image.m`, `image.f` on orientations; `hidden` on categories; `groupLead` and the
   translated `name` and `description` on axes. Plus a real axis `categoryId`. `generalName`, `description` and
   category `name` become plain translated texts. Answers (and questions) get the same lists, answers for
   `step`. A reference implementation exists on a local branch stacked on the draft above (not pushed, on
   hold).
   - The API stores the lists without knowing the keys; the client validates them with `QUIZ_DRAFT_KEYS`, which
     already describes every key (list, kind, default, options). Adding a new key or a new orientation kind then
     costs nothing on the API: no migration, no release, no change of the stored shape.
   - Where it stops working: a value that is not a string, number or boolean (for example a nested grouping)
     does not fit a key/value pair, and the API cannot enforce rules on keys it does not know. Anything the API
     must act on (identity, order, references it keeps true such as `categoryId`) stays a field.
4. **Smaller items:** `label.compare` in the header schema; the axis `type` enum in OpenAPI; the
   `categories` type of `CreateSurveyRequest` in OpenAPI (`CreateCategoryRequest`, not `OptimizedCategory`); the
   `axis` list in `GetSurveyResponse` in OpenAPI; optionally empty descriptions and no colour.

The app side: gi-org-pl/mypolitics-app#939 (draft, on hold until the direction is decided). It sends only what
the API types (a plain https `logoUrl`, plain names and descriptions, the avatar string, the icon as the avatar's
icon kind), sends the added types and the lists only to an API version that has them, and keeps the legacy read path for quizzes
published before.

## Open points (owner and API owner)

- **Key/value lists vs fields (blocking for proposal 3).** The proposal above follows the shape result
  sections already have. The alternative is a field per key (`slogan`, `website`, `nameForms`, ...), which costs
  an API release for every new editor setting.
- **Orientation kind:** `config` `kind` (no API change per kind) or new `OrientationType` values (an API release
  per kind).
- **Per-orientation weights of one answer:** the editor lets one answer weigh differently for each orientation;
  the API holds one weight per answer and the calculator reads it. Changing that needs the calculator's owners.
- **Axis texts in other languages:** translated `copies` (proposal 3) or translated `name` and `description`
  fields (a breaking retype, which the API's rules forbid without a major version).
- **The round-trip script:** commit it as a test next to the bundle export (it needs the API's DTO classes, so
  the validation half stays outside this repository), or keep it as a one-off.
