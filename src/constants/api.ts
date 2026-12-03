// The address of the API when the build names none. A build names another
// one in the variable VITE_API_URL - it is read where the client is created.
export const DEFAULT_API_URL = "https://api.mypolitics.pl/api";
export const API_TIMEOUT_MS = 30_000;

// The local mock of the API (`yarn dev:mock`): the one quiz it serves - "Test
// męskości" of the old site - under the project and survey identifiers here,
// and where it keeps the results handed in. The survey keeps the identifier
// it had on the old site; the project has none there, so it is made up.
export const MOCK_PROJECT_ID = "mock-project-test-meskosci";
export const MOCK_SURVEY_ID = "60683ab99e9c380006f2db00";
export const MOCK_RESULTS_STORAGE_KEY = "mypolitics:mock-results";
