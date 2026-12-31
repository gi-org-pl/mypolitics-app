// The views of the app a person has opened in this tab's session: one key
// per route, holding `VIEW_VISITED`. The header logo plays its animation on
// the first visit of each.
export const VIEW_VISIT_STORAGE_KEY_PREFIX = "mypolitics:view-visited:";
export const VIEW_VISITED = "1";

// The comparisons a person made in this browser: one key per result of the
// taker, holding a `StoredComparison` as JSON. Shared between tabs and kept
// after the browser is closed.
export const COMPARISON_STORAGE_KEY_PREFIX = "mypolitics:comparison:";

// What follows the prefix above for a comparison opened from a link by
// someone who is not in it: their own copy, kept per link value.
export const COMPARISON_LINK_KEY_PREFIX = "link:";

// The results handed in from this browser, newest first: a list of
// `OwnResult` as JSON. A comparison opened from a link offers to join it
// with one of them.
export const OWN_RESULTS_STORAGE_KEY = "mypolitics:own-results";

// The build of the app this tab last reloaded itself from because a file of
// that build was gone: the `version` of React Router's manifest. A tab reloads
// at most once per build (`reloadOnStaleChunk`).
export const STALE_CHUNK_RELOAD_STORAGE_KEY = "mypolitics:stale-chunk-reload";

// Answering by swiping (`utils/survey/swipe`): "true" once a person has
// switched it off in the options of a quiz, and "true" once they have seen the
// card show how it moves. Both hold for every quiz.
export const SWIPE_OFF_STORAGE_KEY = "mypolitics:swipe-off";
export const SWIPE_DEMO_SEEN_STORAGE_KEY = "mypolitics:swipe-demo-seen";

// Written and removed at once, to see whether the browser keeps a write.
export const STORAGE_PROBE_KEY = "mypolitics:storage-probe";
