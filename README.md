![mypolitics-app header](https://raw.githubusercontent.com/gi-org-pl/mypolitics-app/main/.github/image/header.png)

# myPolitics

## Repository contents

Repository contains myPolitics front-end project.

Project is using tools in versions listed below:

| Technology | Version |
| ---------- | ------- |
| Node.js    | ^24.x   |
| TypeScript | ^5.9    |
| Yarn       | ^1.22   |

Project's main dependencies are listed below.

| Dependency        | Version |
| ----------------- | ------- |
| Vite              | ^7.2    |
| React             | ^19.x   |
| Tailwind CSS      | ^4.x    |
| Vitest            | ^4.x    |
| Playwright        | ^1.x    |
| Zod               | ^4.x    |
| Axios             | ^1.x    |
| Zustand           | ^5.x    |
| Storybook         | ^10.x   |
| Lingui            | ^6.x    |
| @gi-org-pl/athena | ^1.x    |

### Package descriptions

- **Vite** - Next-generation frontend build tool providing fast development experience with instant HMR and optimized production builds
- **React** - JavaScript library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Zod** - TypeScript-first schema validation library for runtime type checking
- **Axios** - Promise-based HTTP client for making API requests
- **Vitest** - Fast unit testing framework powered by Vite
- **Playwright** - End-to-end testing framework for reliable cross-browser testing
- **Zustand** - Lightweight state management library for React applications
- **Storybook** - UI development environment and playground for building, previewing, and testing isolated components interactively
- **Lingui** - Internationalization (i18n) library for React with compile-time message extraction and type-safe translations
- **[@gi-org-pl/athena](https://www.npmjs.com/package/@gi-org-pl/athena)** - Our front-end component package, published to npm. You can [modify it here](https://github.com/gi-org-pl/athena)

## Infrastructure

This is a frontend-only project that runs locally using Vite development server.

## Setting project up

This app uses Node.js and Yarn package manager. In order to set up project, follow these steps:

1. Install Node.js (v24.x or higher):
   - Download from [nodejs.org](https://nodejs.org/)
   - Use a version manager like [nvm](https://github.com/nvm-sh/nvm)

2. Install Yarn globally:

   ```shell
   npm install --global yarn@^1.22
   ```

3. Clone project by running:

   ```shell
   git clone <your-repository-url>
   ```

4. Navigate to the project directory:

   ```shell
   cd mypolitics-app
   ```

5. Install dependencies using Yarn:

   ```shell
   yarn install
   ```

## Running the project

To start the development server:

```bash
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

### Signing in locally

The session is a cookie of the API that the page cannot read, so every account request is sent with credentials, and the API has to answer it with CORS for the page's own origin. The production API (`https://api.mypolitics.pl`, the default `VITE_API_URL`) allows only `https://mypolitics.pl` and `https://dev.mypolitics.pl`, and its cookie is not sent from `localhost` anyway, so `yarn dev` against it always shows the signed-out state.

To sign in on your machine, run the API locally (mypolitics-survey-producer-api, at `http://localhost`) and point the app at it:

```bash
VITE_API_URL=http://localhost/api yarn dev
```

Outside production the API's cookie is `mp_session` without `Secure`, and `localhost:5173` and `localhost` are the same site, so the cookie travels. The local API allows only `http://localhost` in CORS, so add the app's origins to the list of your local API - `http://localhost:5173` for `yarn dev` and `http://localhost:4173` for `yarn preview` - in `src/core/infra/http/cors/cors.config.ts` of mypolitics-survey-producer-api, as an uncommitted local change. In the API's `.env`, `FRONTEND_URL=http://localhost:5173` brings a Google sign-in back to the development server, and `USE_GOOGLE_CONNECTION=false` signs in through the API's local stand-in of Google.

The unit tests use fakes of the client (`src/utils/vitest/auth/`), the stories a client that reaches no server (`createOfflineAuthClient`), and the end-to-end tests answer the account endpoints in the browser (`e2e/account/mockAuthApi.ts`).

## Environment variables

The app is configured at build time with Vite variables. Every variable is optional: a variable that is unset, empty or blank falls back to its default.

| Variable                  | Default                         | What it sets                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_API_URL`            | `https://api.mypolitics.pl/api` | Base address of the myPolitics API, without a trailing slash. The default is `DEFAULT_API_URL` in `src/constants/api.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `VITE_RESULTS_EMAIL_URL`  | none - the e-mail card is off   | Full `https` address of the endpoint that e-mails a taker the link to their results; the request is posted to it as it is. With it, the questionnaire shows the e-mail card after demographics. Without it, or with a value that is not an `https` address, the card is left out and no request is made. Read into `RESULT_LINK_URL` in `src/constants/survey.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `VITE_ANSWER_COUNTS_URL`  | none - the stats card is off    | Full `http` or `https` address of the source of answer counts for the stats chart checkpoint; it is asked with `GET` and the query parameter `surveyId`, once per quiz and page load. With it, the questionnaire can show the stats chart card after an answer on the rare side. Without it, or with a value that is not an absolute web address, nothing is requested and the card never appears. No endpoint serves the counts yet. Read in `getAnswerCounts` in `src/services/api/client/getAnswerCounts.ts`                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `VITE_GTM_ID`             | none - no analytics             | The Google Tag Manager container, `GTM-` and letters or digits. With it, the app loads Google Tag Manager - and through it Google Analytics 4 - for a person who allowed analytics in the cookie settings, and never before. Without it, or with a value that is not a container identifier, nothing is loaded whatever the choice. The dev site's build does not set it, so the dev site loads no analytics and never sends to the production container. Read into `GTM_ID` in `src/constants/analytics.ts`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `VITE_POSTHOG_KEY`        | none - no PostHog               | The public key of the PostHog project, `phc_` and letters or digits. With it, the app loads PostHog for a person who allowed it in the cookie settings, and never before. Without it, or with a value that is not such a key, nothing of it is loaded whatever the choice. The dev build takes it from the repository variable `DEV_POSTHOG_KEY`, production from `PRODUCTION_POSTHOG_KEY`. Read into `POSTHOG_KEY` in `src/constants/analytics.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `VITE_TURNSTILE_SITE_KEY` | none - no captcha               | The public site key of the Cloudflare Turnstile widget of the registration (`/sign-up`). With it, the form loads Cloudflare's script, shows the widget and sends its token as `captchaToken`; without it, there is no widget and no token (the API must then not require one). The secret key stays with the API. Read into `TURNSTILE_SITE_KEY` in `src/constants/auth.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `VITE_NOINDEX`            | off - the site may be indexed   | Keeps the build out of search engines, as the dev site is. Any value other than blank, `false` or `0` turns it on: every page then carries `<meta name="robots" content="noindex, nofollow">`, and the build writes a `robots.txt` that disallows everything and no `sitemap.xml`. Off, the build writes a `robots.txt` that allows crawling and names the sitemap, and a `sitemap.xml` of the indexable pages. Read into `SITE_NOINDEX` in `src/constants/document.ts`, and in `react-router.config.ts` for the files                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `VITE_SITE_URL`           | `https://mypolitics.pl`         | The address of the site this build is served at: canonical links, `og:url`, the share image and the sitemap name their pages under it. Only its origin is used (scheme, host and port; a path or a trailing slash is dropped). A value that is not an `http` or `https` address counts as unset. The dev site is built with `https://dev.mypolitics.pl`. Read into `SITE_URL` in `src/constants/document.ts`, and in `react-router.config.ts` for the sitemap                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `VITE_QUIZ_LIST_MIN`      | none - no such pages            | Makes the pages of the quizzes of the API's list (see [Build](#build)). A whole number: the fewest quizzes the API has to list; with 0 the list may be empty, but the API still has to give it. The build fails when the API does not answer, gives no list, or lists fewer; it only counts them, and does not tell which one is missing. Raise it when a quiz is added to the lists, and lower it before one is taken off them, or every deployment stops. Without it no quiz has a page of its own and a build without the API goes on, as in `yarn dev`, on a pull request and in a local build. Set it in every build that is published: the dev site takes it from the repository variable `DEV_QUIZ_LIST_MIN` (0 when unset; 24 once every quiz is in the API, see [Dev site](#dev-site)). Read in `react-router.config.ts` (through `src/utils/seo/loadListedQuizSlugs.ts`) and in `src/services/api/quizCatalogueLoader.ts`                                       |
| `VITE_EDITOR`             | none - no editor                | `true` turns on the quiz editor while it is being built: the pages `/editor/{draftId}` (and, as they come, `/editor`, `/editor/new`, `/editor/{draftId}/try`). Any other value leaves them answering with the 404 page. On in `yarn dev` (`.env.development`), on the dev site, in production and in the build the end-to-end tests and the screenshots run against. Read by `isEditorEnabled` in `src/utils/editor/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

Vite reads the variables when `yarn dev` or `yarn build` starts, so a change needs a restart or a new build. Set them in the environment of the command:

```bash
VITE_API_URL=https://api.example.test/api yarn build
```

or in a `.env.local` file in the project root, which Git ignores:

```bash
VITE_API_URL=https://api.example.test/api
```

Only variables prefixed with `VITE_` reach the app, and their values are public: they are written into the built files. Declare every new variable in `src/vite-env.d.ts` and add it to the table above.

## Available scripts

```bash
yarn dev              # Start development server
yarn build            # Build for production
yarn preview          # Start production server (after build)
yarn test             # Run unit tests with Vitest
yarn test:coverage    # Run tests with coverage report
yarn e2e              # Run end-to-end tests with Playwright (Chromium, Firefox, WebKit)
yarn e2e:local        # Run them in Chromium only
CI=1 yarn e2e:local   # The run before a pull request: builds and serves its own app
yarn e2e:ui           # Run Playwright tests in UI mode
yarn lint             # Run Biome linter
yarn lint:fix         # Fix linting issues automatically
yarn storybook        # Run Storybook in development mode
yarn storybook:build  # Build Storybook for production
yarn i18n:extract     # Extract messages from source files into .po catalogs
yarn i18n:compile     # Compile .po catalogs into TypeScript message files
yarn i18n:check       # Check the catalogs (in sync, translated, consistent)
```

## Build

This project uses Vite and React Router for building and serving the application. The build process generates optimized static assets for production deployment.

Build the project with `yarn build` and preview the production build locally with `yarn preview`.

The app is built in SPA mode with prerendered pages. The pages of `PRERENDER_PATHS` (`src/constants/seo.ts`) are written out as HTML, with their text and head tags, so search engines and link previews read them without running the scripts: home (`index.html`), the legal documents (`terms/index.html`, `privacy/index.html`, `gdpr/index.html`) and sign-in (`login/index.html`, not indexed).

The app has no quiz of its own: a quiz exists when the API's list or its address in the API says so. With `VITE_QUIZ_LIST_MIN` the build reads the list first and gives every quiz of it a page (`quizzes/<slug>/index.html`) with a head made of its name and description in the API, its share image, a row of the sitemap and a line of `llms.txt`. A quiz without a description, or one whose details cannot be read, is described by a sentence with its name; the build names the quizzes whose details it could not read. A quiz the API has no address of yet is in the lists only, and the build names it too. A quiz published later has its page after the next build; until then the browser reads it like a quiz of the community.

The build checks the budget of JavaScript a page loads before it can run (#295): after the build, `buildEnd` in `react-router.config.ts` measures the scripts named by the built pages of `BUDGET_PAGES`, compressed with gzip, prints the numbers, and fails the build when a page goes over `INITIAL_SCRIPT_BUDGET_BYTES` (`src/constants/budget.ts`). The budget is a guard against growth nobody meant - the size last measured on `main` plus 4 KB of room - not the target: the target of 170 KB is tracked in #295 and #452. A change that has to go over it raises it in the same pull request and says why.

The fonts (Roboto and Poppins) are served by the app from `@fontsource-variable/roboto` and `@fontsource/poppins`, imported in `src/index.css`; no page requests Google Fonts. Raster pictures of the home page are WebP.

The link preview image of every quiz with a page is drawn at build time too, as `quizzes/<slug>/share.png` (1200 x 630): the route `src/pages/quizzes.$quizSlug_.share[.png].ts` lays out `QuizShareImage` with [Satori](https://github.com/vercel/satori), in Poppins from `@fontsource/poppins`, and draws it with [resvg](https://github.com/yisibl/resvg-js). The page of the quiz names it in `og:image` and `twitter:image`.

The lists of quizzes (home, `/quizzes`, `/edu`, the similar quizzes) come from the API: `GET /v1/survey` with the tags of `QUIZ_LIST_TAGS` (`src/constants/quiz-list.ts`). With no tagged quiz the site has none: the home page opens with the first section it still has, and `/quizzes` says that there is no quiz yet. The build reads the list once for the prerendered pages and writes it as `quiz-catalogue.json`; the browser opens with that list and reads the API again, so a quiz published and tagged after the build is shown without a new deployment. When the API does not answer the build, the pages are written with grey shapes in place of the quizzes and the browser fills them; a build with `VITE_QUIZ_LIST_MIN` fails instead.

The number of fills of a quiz is what the API counts for its project plus, for the quizzes moved from the old site, what the old site counted (`LEGACY_QUIZ_TAKERS` in `src/constants/legacy-quiz-takers.ts`; `getTotalTakers` adds the two). The old site counts until it is switched off, so right before `mypolitics.pl` moves to this app run `node scripts/refresh-legacy-takers.mjs --write` and merge the new numbers. Afterwards there is no old site to read them from.

The lists open in the recommended order, by the quality score of each quiz (`getQuizScore`; the weights, the averages and the boosts are in `src/constants/quiz-score.ts`). It is counted from the number of fills, the completion rate, the rating and the age of the quiz, never from what the quiz is about. The API gives neither a completion rate nor a rating yet, so every quiz has the averages; `quizListItemSchema` reads both from `project` (`completionRate`, 0 to 1, and `averageRating`, 0 to 10) once they are there. To put a quiz forward, tag it `featured` or `hero` in the moderation panel.

For language models and AI search (#411) the build also writes `llms.txt` (what the site is, its quizzes, how results are worked out, the documents; `src/utils/seo/getLlmsTxt.ts`, in the format of <https://llmstxt.org>) and the legal documents as Markdown (`terms.md`, `privacy.md`, `gdpr.md`). They come from resource routes in `src/pages/` listed in `LLMS_PATHS`; a build kept out of search engines (`VITE_NOINDEX`) removes them after the build, as plain text cannot carry a `noindex`. `robots.txt` names the crawlers of language models (`AI_CRAWLERS`) in a group of their own with the rule every crawler gets.

Every other address - a result, an unknown quiz, an unknown page - is served by `build/client/__spa-fallback.html`, the empty shell of the app. **A host of the build must answer every address that has no file with that file** (as its 404 or fallback document), not with `index.html`, which is the home page. The dev site does this with a copy named `404.html`, production with the router of [mypolitics-app-iac](https://github.com/gi-org-pl/mypolitics-app-iac); `yarn preview` does it through `spaFallbackPreview` in `vite.config.ts` (`src/utils/seo/spaFallbackPreview.ts`). A prerendered page is a folder with an `index.html`, so a host that serves folders only at an address with a trailing slash redirects `/terms` to `/terms/`.

After the build, `buildEnd` in `react-router.config.ts` writes `build/client/robots.txt` and, unless the build is kept out of search engines (`VITE_NOINDEX`), `build/client/sitemap.xml`. The sitemap lists `INDEXABLE_PATHS` of `src/constants/seo.ts`, and the prerender list (`PRERENDER_PATHS`) is built from the same constant, so a page is never in the sitemap without being prerendered. The pages of the quizzes of the API's list are added to both.

## Dev site

`main` is published to <https://dev.mypolitics.pl> with GitHub Pages by `.github/workflows/deploy-dev.yml`. It is the place to test the app while `mypolitics.pl` still serves the old product. It is not for search engines: it is built with `VITE_NOINDEX`, so every page carries a `noindex` robots tag and its `robots.txt` disallows everything. Pages cannot send an `X-Robots-Tag` header, so the tag in the pages is the only `noindex` it has. The workflow stops the deployment if either is missing.

- **When** - on every push to `main`, and when the quizzes of the public lists change. Once an hour the workflow reads the lists from the API and compares them with the version published as `quiz-list-version.txt`; only when they differ does it start a deployment, of the newest `main`. If the API or the site cannot be read, that run fails and nothing is published. To publish something else, start the workflow by hand from the Actions tab on `main` and give it a branch, a tag or a commit in the `ref` field: the dev site then shows that code until the next deployment.
- **What** - the static build of `yarn build`, with a copy of the empty shell of the app (`__spa-fallback.html`) as `404.html`, so an address the build has no file for (a result) opens the app. The prerendered pages (home, the quizzes, the legal documents, sign-in) are files of their own and answer 200.
- **Storybook** - the same deployment carries the component library at <https://dev.mypolitics.pl/storybook/>. The workflow builds it with `yarn storybook:build --quiet --output-dir build/client/storybook` after the app build and before the artifact is uploaded. It is covered by the same `robots.txt`, and its pages carry a `noindex` meta.
- **Where it points** - the build takes its addresses from repository variables (Settings, Secrets and variables, Actions, Variables): `DEV_API_URL`, `DEV_RESULTS_EMAIL_URL` and `DEV_ANSWER_COUNTS_URL` become `VITE_API_URL`, `VITE_RESULTS_EMAIL_URL` and `VITE_ANSWER_COUNTS_URL`. Unset, each has the default of the [table above](#environment-variables). `VITE_NOINDEX` is set by the workflow itself, not by a variable, and `VITE_SITE_URL` is `https://dev.mypolitics.pl` unless the variable `DEV_SITE_URL` names another address. The repository variable `VITE_TURNSTILE_SITE_KEY` is passed to the build under the same name. The build also has `VITE_QUIZ_LIST_MIN` from the variable `DEV_QUIZ_LIST_MIN` (0 when unset), so a deployment stops when the API does not answer or lists fewer, and `VITE_EDITOR=true`, so the quiz editor can be tried there. Leave that variable unset until the quizzes are imported: the site shows only what the API has, which may be nothing before that. After the import, when `node scripts/check-quizzes-in-api.mjs` finds all 24, set it to 24, so that a deployment with fewer stops.
- **One site** - Pages has one site per repository, built for the root of a domain. There is no preview per pull request, and the app does not work under `gi-org-pl.github.io/mypolitics-app/`.

Set up once, outside this repository, by an administrator:

| Where                      | What                                                                                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository settings, Pages | Source: "GitHub Actions". Custom domain: `dev.mypolitics.pl` (a `CNAME` file in the build is ignored for this kind of deployment). "Enforce HTTPS" once the certificate is issued |
| DNS of `mypolitics.pl`     | `dev` as a `CNAME` to `gi-org-pl.github.io`, not proxied                                                                                                                          |
| The API                    | `https://dev.mypolitics.pl` among the origins the API allows. Without it the browser refuses the API's answers and no quiz loads                                                  |

## Production

`.github/workflows/deploy-production.yml` builds the site for <https://mypolitics.pl> and publishes it to the S3 bucket `mypolitics-app-production`, which CloudFront serves. The bucket, CloudFront and the router with the redirects are in [mypolitics-app-iac](https://github.com/gi-org-pl/mypolitics-app-iac). Until the DNS records of mypolitics.pl lead to CloudFront, a deployment is visible only at the distribution's own `*.cloudfront.net` address, and mypolitics.pl still serves the old product.

- **When** - when the workflow is started by hand from the Actions tab, and when the quizzes of the public lists change (below). A merge to `main` publishes the dev site only. It fails before publishing when the build is not one of production (kept out of search engines or for another address), and when the API lists fewer quizzes than the repository variable `QUIZ_LIST_MIN` (20 when unset).
- **New quizzes** - once an hour `.github/workflows/rebuild-production.yml` reads the lists from the API and compares them with the version published as `quiz-list-version.txt`. When they differ, it starts `deploy-production` with `live` as the `ref`: the commit that mypolitics.pl names in `commit.txt` is built and published again, never a newer `main`. It does nothing while mypolitics.pl publishes no commit, so before the switch and after a return to the old product. Until the rebuild a new quiz is on the lists and opens, but its own address answers 404 with the app in it, so it has no link preview and search engines skip it.
- **Where it points** - `VITE_SITE_URL` is `https://mypolitics.pl`, `VITE_EDITOR` is `true`, and `VITE_TURNSTILE_SITE_KEY` is the repository variable of that name. The workflow leaves the others unset on purpose: `VITE_API_URL` has the right default, `VITE_NOINDEX` is for the dev site, and `VITE_RESULTS_EMAIL_URL` and `VITE_ANSWER_COUNTS_URL` have no endpoint yet. `VITE_GTM_ID` is the repository variable `PRODUCTION_GTM_ID`: unset, production loads no analytics, and the workflow stops when it is not a container ID. Set it only after #496 is done, because the next build publishes it, the automatic ones of `rebuild-production.yml` included. `VITE_POSTHOG_KEY` is the variable `PRODUCTION_POSTHOG_KEY` in the same way: unset, production has no PostHog.
- **At the `*.cloudfront.net` address** - the pages, addresses, redirects and headers can be checked. Reading from the API and signing in do not work there, as the API answers only the two origins of the site.
- **Who can publish** - only the GitHub users AdrianOrlow, oskarbarcz and gieniek-ai. For anyone else the run fails at its first step with the name and the reason, and so does a re-run started by them. The hourly rebuild may republish the live commit (`ref` = `live`) and nothing else. The list is in the step "Check who started the run" of both jobs of the workflow; the guard is on `main`, which is the only branch the `production` environment accepts, so a branch cannot remove it.
- **Which commits** - only commits of `main`. The workflow resolves the `ref` to a commit first and stops when that commit is not on `main`, so a branch or a fork cannot be published.
- **Going back to an earlier version** - start `deploy-production` with the older commit of `main` as the `ref`. The rebuilds after it keep that commit.
- **Old files** - the hashed files in `/assets` are never deleted, because open tabs and cached pages still ask for them.
- **Going back to the old product** - revert the change of the DNS records in [cloudflare-iac](https://github.com/gi-org-pl/cloudflare-iac).

The bucket is named in the workflow, the distribution in the repository variable `PRODUCTION_DISTRIBUTION_ID` (`tofu output distribution_ids` in mypolitics-app-iac), and the role it takes in AWS is in [aws-iac](https://github.com/gi-org-pl/aws-iac). That role accepts only runs of the environment `production`, which is limited to `main`: start the workflow on `main`, and name an older commit of `main` in `ref`.

## Testing

This project includes both unit testing and end-to-end testing:

- **Unit Tests**: Uses Vitest with React Testing Library for component and utility testing
- **E2E Tests**: Uses Playwright for browser-based end-to-end testing. Pull requests get no e2e job: run `CI=1 yarn e2e:local` before opening one (`CI=1` makes Playwright build and serve the current code instead of reusing whatever answers on port 4173). The full suite runs once a day on `main` (`.github/workflows/e2e.yml`); on a pull request with the `e2e` label, or by hand on a branch, only the specs of the areas the changes touch run (`e2e/affected-areas.json`)

Run tests with:

```bash
yarn test              # Run unit tests
yarn test:coverage     # Run tests with coverage
yarn e2e               # Run E2E tests in all three browsers
yarn e2e:local         # Run E2E tests in Chromium only
CI=1 yarn e2e:local    # The same on a fresh build - the run before a pull request
yarn e2e:ui            # Run E2E tests in UI mode
```

## Linting

This project uses BiomeJS for code linting and formatting. Biome is a fast, all-in-one toolchain that replaces ESLint, Prettier, and other tools.

- **Linter**: BiomeJS provides fast linting with TypeScript support
- **Formatter**: Built-in code formatter with consistent style
- **Import Organization**: Automatic import sorting and organization

Run linting with:

```bash
yarn lint              # Check for linting issues
yarn lint:fix          # Automatically fix linting and formatting issues
```

The project is configured with custom linting rules in `biome.json`, including complexity checks, style rules, and correctness validations for TypeScript files.

## Pre-check

Every pull request from a branch of this repository that is ready for review gets an AI pre-check (`.github/workflows/frontend-pre-check.yml`): an isolated reviewer checks the diff against [gi-tech-standards](https://github.com/gi-org-pl/gi-tech-standards) and `AGENTS.md`, comments on real findings, and posts one **Pre-check** comment with the technical decisions of the pull request and what QA should test. One label - `pre-check: clean`, `pre-check: advisory` (only non-blocking findings), `pre-check: changes` or `pre-check: human review` (CI, dependencies, build configuration, changes without a reviewable diff, or a diff too large to review) - and the check `frontend-pre-check / review` show the outcome; the check passes for "clean" and "advisory", and for "needs a person" with a warning where an approval of the head is the gate: on `main` the ruleset requires an approval of the most recent push, and on any branch an approval of the head by a person who can write to the repository, other than the author, turns the check green (a review re-derives it, without a new pre-check); it fails for "changes needed", for a run that did not finish and for a pull request that was not pre-checked. The pre-check is advisory: a person still approves, and automation reads the check of the head commit, never the label. The workflow and the reviewer's instructions live in [frontend-workflows](https://github.com/gi-org-pl/frontend-workflows), described in its [pre-check process](https://github.com/gi-org-pl/frontend-workflows/blob/main/docs/pre-check/PROCESS.md). Pull requests from forks and bots get no pre-check, because GitHub gives their runs no secrets: the check fails for them, and a person reviews and merges them. The reviewer does not open Figma: when the issue links a design, the pull request description has to show the changed views next to the Figma frames, and the pre-check checks that this comparison is there.

## Visual testing

This project uses Storybook for visual testing and component development. Storybook provides an isolated environment to develop, test, and document UI components independently.

- **Component Development**: Build and test components in isolation
- **Visual Testing**: Preview components with different props and states
- **Documentation**: Auto-generate component documentation from stories
- **Addons**: Includes accessibility, docs, and Vitest integration addons

Run Storybook with:

```bash
yarn storybook        # Start Storybook development server (http://localhost:6006)
yarn storybook:build  # Build Storybook for production deployment
```

## Analytics

Analytics runs only for a person who allowed "Google Analytics 4" or "Ads by Google" in the cookie preferences (`src/components/consent/`), and only in a build with `VITE_GTM_ID`. Production is to use the container of the legacy app, `GTM-PK4LNT7`: `deploy-production.yml` takes it from the repository variable `PRODUCTION_GTM_ID`, which is set after the container changes of #496. The dev site has none: `deploy-dev.yml` does not set `VITE_GTM_ID`. `AnalyticsLoader` sets Google Consent Mode v2 with everything denied, then grants `analytics_storage` for Google Analytics 4 and `ad_storage` and `ad_user_data` for Ads by Google, as the person chose, and loads Google Tag Manager. `ad_personalization` stays denied whatever the choice (`toConsentModeUpdate`): the privacy policy says ads are never aimed by the quizzes a person opened. The preferences list only the tools the app uses (`CONSENT_OPTIONAL_CATEGORIES`, and PostHog in a build that has it); a choice stored under another list is asked for again. Refusing both denies everything again, removes the `_ga` cookies, and the next page does not load Google Tag Manager. Refusing Google Analytics 4 also switches its tags off at once with Google's `ga-disable-<id>` (`setAnalyticsDisabled`), since with Consent Mode alone a tag already on the page goes on sending without cookies; allowing it again switches them on. Refusing one of the two alone removes its cookies too (`_ga*` for Google Analytics 4, `_gcl_*` and `_gac_*` for Ads by Google; Google's cookies on its own domains cannot be reached from the page).

The address analytics sees never holds the identifier of a result (a key to it), a query or a fragment (`toAnalyticsLocation`): the app sets `page_location` and `page_referrer` before the container runs, and reports every page change itself as a `virtual_page_view` event with the cleaned `page_location`. **The container has to be set up for this**: the GA4 Google tag must not send its own page view (`send_page_view` off) nor measure "page changes based on browser history" (enhanced measurement), and must count a page view on the `virtual_page_view` event with `page_location` from the data layer variable of that name. No event of a page with a private address may be a key event in GA4: Google reports a key event with the address the browser has, whatever `page_location` says (the property marks `wejście_na_wyniki`, made of every page view under `/results`).

Two things the app does itself. It tells Google Tag Manager which tags not to run (`GTM_BLOCKLIST` in `src/constants/analytics.ts`): those of other companies and custom HTML, so the Meta Pixel, Hotjar and Amplitude of the legacy app do not start, and Google's Conversion Linker, which sends the address of a result as it is. All six tags `GTM-PK4LNT7` had on 30 December 2026 (version 6) are of these kinds, its Google Analytics 4 too, so until the container gets a Google tag for this app it sends nothing from it. Before a new kind of tag is added, check which address it sends from a result. And every page has the referrer policy `strict-origin` (`REFERRER_POLICY` in `src/constants/document.ts`), so a page opened from a result sees only the address of the site as its referrer.

Events are sent with `useTrackEvent` (`src/utils/analytics/`), never straight to `window.dataLayer`. An event carries at most the slug of the quiz or the way a sign-in went - never an answer, a result, its identifier or anything about the person (no address, name, token or account identifier).

| Event                      | When                                                                                                                     | Parameters                                                       | Legacy event    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- | --------------- |
| `quiz_view`                | a quiz is read and shown                                                                                                 | `quiz`                                                           | `quiz_view`     |
| `survey_finish`            | the result of a quiz is calculated                                                                                       | `quiz`                                                           | `survey_finish` |
| `results_view`             | a result page is opened                                                                                                  | none (the legacy event sent the result identifier)               | `results_view`  |
| `sign_in_complete`         | a sign-in ends: with a password on the sign-in card (page or dialog), or with Google once the person is back on the site | `method`: `password` or `google` (`signedInWith` of the account) | -               |
| `sign_up_submitted`        | the API accepted a registration form (202)                                                                               | none                                                             | -               |
| `email_verified`           | an address was confirmed with the link of its e-mail                                                                     | none                                                             | -               |
| `password_reset_completed` | a new password was set with the link of its e-mail                                                                       | none                                                             | -               |

### PostHog

PostHog (EU cloud) runs next to Google Analytics, on its own: only for a person who allowed "PostHog" in the cookie preferences, and only in a build with `VITE_POSTHOG_KEY`. Without the key the preferences do not name it, and nothing of it is downloaded, sent or kept; the first build with a key asks every visitor about cookies again. The library is a file of its own, loaded with the first event, and with everything it does by itself switched off (`src/utils/analytics/posthog/startPosthog.ts`): no autocapture, recordings, heatmaps, surveys, performance, exceptions or feature flags, no code or settings loaded from PostHog, no cookies. It keeps a random identifier in the storage of the site. Taking the consent back stops it at once and removes everything it kept.

It gets every event of the table above, sent with the same `useTrackEvent`, and 21 more, sent with `sendPosthogEvent`, `sendPosthogOnce` or `sendFileDownloaded`:

| Event                   | When                                                                                                                                                         | Parameters                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `virtual_page_view`     | a page is on screen                                                                                                                                          | `page_location`, cleaned as above                                                          |
| `quiz_started`          | the first question of a quiz is on screen                                                                                                                    | `quiz`                                                                                     |
| `quiz_progress`         | a quarter, a half, three quarters is answered                                                                                                                | `quiz`, `percent`: 25, 50 or 75                                                            |
| `quiz_abandoned`        | a started quiz is left before its result: another page is opened, or this one is closed or reloaded; a taker may still come back and finish                  | `quiz`, `last_percent`: the last part answered, 0, 25, 50 or 75, or 100 for every question |
| `result_shared`         | a link that shares a result is copied                                                                                                                        | `channel`: `link`                                                                          |
| `quiz_setting_changed`  | an option of the questionnaire is changed: the breaks between questions, answering by swiping, the remembered statistical data (only that they were removed) | `setting`: `checkpoints`, `swipe` or `saved-data`; `value`: `on` or `off`                  |
| `quiz_restarted`        | the answers are cleared to take the quiz from the start                                                                                                      | `quiz`                                                                                     |
| `answer_way_used`       | a way of answering is used, once per way in a session                                                                                                        | `quiz`, `way`: `button`, `keyboard` or `swipe`                                             |
| `study_answered`        | the offer to take part in the study is answered                                                                                                              | `choice`: `joined` or `declined`                                                           |
| `quiz_list_filtered`    | a quiz list is searched, narrowed or sorted, once per control until the page is loaded anew                                                                  | `filter`: `query`, `resultKinds`, `tags`, `lengths` or `sort`, never the value             |
| `file_downloaded`       | a material, the picture of a result, a quiz file or the AI skill is saved                                                                                    | `file`: an identifier of `POSTHOG_FILES`; `page_location`                                  |
| `editor_way_chosen`     | a way to start a quiz is picked                                                                                                                              | `way`: `blank`, `copy`, `ai` or `file`                                                     |
| `editor_draft_created`  | a quiz to edit is made: on the start screen, by an import, a copy or a new version                                                                           | `way`: the four above, `import`, `new-version`, `account-copy` or `duplicate`              |
| `editor_tab_opened`     | a tab of the editor is opened, once per tab of a quiz                                                                                                        | `tab`: `basics`, `questions` or `results`                                                  |
| `editor_draft_saved`    | the first save of a quiz since the page was loaded                                                                                                           | `place`: `device` or `account`                                                             |
| `editor_quiz_sent`      | a quiz goes to review                                                                                                                                        | none                                                                                       |
| `editor_quiz_withdrawn` | a quiz is taken back from review                                                                                                                             | none                                                                                       |
| `editor_failed`         | something in the editor does not work                                                                                                                        | `action`: what was tried; `reason`: the code the app has for it                            |
| `quiz_published`        | a quiz or its new version becomes public                                                                                                                     | none                                                                                       |
| `sign_in_failed`        | a sign-in ends without an account                                                                                                                            | `method`, `reason`                                                                         |
| `sign_up_failed`        | the API refuses a registration form                                                                                                                          | `reason`                                                                                   |

Two reasons are facts about the account (`suspended`, `mfa-enabled`), so such an event goes without its reason. How a quiz is taken in the try-out of the editor is not told.

`toAllowedEvent` has the last word on what leaves the browser: an event or a property that is not on its list is dropped, whoever added it. **A new event or property goes on the list only if it says nothing about an answer, a result or the person**, and into the privacy policy with it.

## Internationalization

This project uses LinguiJS for internationalization. The source locale is Polish (`pl`) and the supported locales are `pl` and `en`. Message catalogs are `.po` files in `src/locales/{locale}/`, one per unit of the code - a component folder (`components/[domain]/[Component].po`), a folder of `src/utils`, a file of `src/constants` or `src/pages`, and `app.po` for the rest - so pull requests that add texts to different parts of the app change different files (AGENTS.md section 4.7). Only `src/locales/en/` is committed and translated by hand: `pl` is the source locale, so its catalogs only repeat the message ids and are generated (and gitignored) by `yarn i18n:compile`.

- **Message extraction**: Scans source files for `` t`...` `` macros and `Trans` components and updates the `.po` catalogs, then fills English that Lingui left empty from the other catalogs (`scripts/i18n/fill-translations.mjs`)
- **Compilation**: Generates the `pl` catalogs, then compiles the `.po` catalogs of each locale into one optimized TypeScript message file used at runtime
- **Merge conflicts**: `.gitattributes` merges the catalogs with the `union` driver and the `pre-merge-commit` hook runs the extraction, so merging `main` locally rarely conflicts. GitHub does not use merge drivers, so its conflict check can still report one; see AGENTS.md section 8.2 for the recipe
- **Pre-commit hook**: Extraction runs automatically before each commit
- **Check**: `yarn i18n:check` (part of `yarn lint`, so CI runs it) fails when the catalogs are not what extraction writes, a message has no English, or one message has two different English translations

Run i18n commands with:

```bash
yarn i18n:extract     # Extract messages from source files into .po catalogs
yarn i18n:compile     # Compile .po catalogs into TypeScript message files
yarn i18n:check       # Check the catalogs (in sync, translated, consistent)
```

The project is configured in `lingui.config.js`.

## Legal documents

The terms of service (`/terms`), the privacy policy (`/privacy`) and the page on how data is processed (`/gdpr`) are Markdown files in `content/legal/`, one per document and language: `terms.pl.md`, `privacy.pl.md`, `gdpr.pl.md` (an English text would be `terms.en.md`). The app turns them into HTML when it is built (`src/utils/legal/legalDocumentPlugin.ts`, with [marked](https://marked.js.org/)), so the browser gets the finished text and no Markdown parser. The folder sits at the root of the repository, outside `src/`: it holds content, not code, and is versioned with it.

Each file starts with a front matter block of `key: value` lines:

```md
---

title: Regulamin serwisu
version: "1.1"
lastUpdated: 2026-12-01
effectiveFrom: 2026-12-15
history: 1.1 | 2026-12-01 | What changed in this version
history: 1.0 | 2023-09-17 | What the previous version was
---

## I. First section {#first-section}
```

- `version` is the version in force; it has to be one of the `history` lines.
- `lastUpdated` is the date the text last changed, `effectiveFrom` the date the version takes effect. Set `effectiveFrom` when the version is published; until then the page leaves it out.
- `history` is one line per version, newest first: `version | date | what changed`. The earlier texts are the history of the file in Git.
- The body starts at `##`: the title of the page is the only first-level heading. Every heading ends with its anchor, written in English (`## Używane pliki cookies {#cookies-used}` is `#cookies-used`); a heading without one, or with an anchor that is not English words joined by hyphens, stops the build. The table of contents is built from the headings. An anchor is part of an address, so renaming one breaks saved links: keep the old one in `LEGACY_LEGAL_ANCHORS` (`src/constants/legal.ts`).

A file that breaks these rules stops the build. `yarn test` also checks each document.

## Working with Athena

`@gi-org-pl/athena` exports all ours reusable components. If you need new reusable component, please update athena package instead of creating a new component in the project. Create new components in the project only if they will be used only in this specific project.

Athena is installed from npm like any other dependency, no token or `.npmrc` needed. Its styles are loaded in `src/index.css` with `@import "@gi-org-pl/athena/athena.css";`, which also imports Tailwind CSS and Athena's theme.

A new Athena version is published automatically after each merge to Athena's `main` (see [releases](https://github.com/gi-org-pl/athena/releases)). To use it:

```bash
yarn upgrade @gi-org-pl/athena --latest
```

## Resources

- [Vite Documentation](https://vite.dev/) - Vite build tool documentation
- [React Router Documentation](https://reactrouter.com/) - React Router framework documentation
- [React Documentation](https://react.dev/reference/react) - React.js reference
- [Learn React](https://react.dev/learn) - an interactive React.js tutorial
- [Tailwind CSS Documentation](https://tailwindcss.com/) - Tailwind CSS documentation
- [Vitest Documentation](https://vitest.dev/) - Vitest testing framework documentation
- [Playwright Documentation](https://playwright.dev/) - Playwright E2E testing documentation
- [BiomeJS Documentation](https://biomejs.dev/) - BiomeJS linter and formatter documentation
- [Storybook Documentation](https://storybook.js.org/) - Storybook component development and visual testing documentation
