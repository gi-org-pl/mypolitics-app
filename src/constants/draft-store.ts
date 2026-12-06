// The browser database that keeps quiz drafts and their images, and the
// channel on which one tab tells the others that it saved a draft.
export const DRAFT_STORE_DB_NAME = "mypolitics-quiz-drafts";
export const DRAFT_STORE_DB_VERSION = 1;
export const DRAFT_STORE_CHANNEL = "mypolitics-quiz-drafts";

// How an image kept in the browser's store is addressed in a draft:
// `local:` and the id the store gave it.
export const LOCAL_ASSET_PREFIX = "local:";
