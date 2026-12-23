// The address of the API when the build names none. A build names another
// one in the variable VITE_API_URL - it is read where the client is created.
export const DEFAULT_API_URL = "https://api.mypolitics.pl/api";
export const API_TIMEOUT_MS = 30_000;

// How long a page that has its quiz waits for what it can do without: how many
// times the quiz was solved, and the address a replaced version is at now.
export const QUIZ_EXTRAS_TIMEOUT_MS = 3000;
