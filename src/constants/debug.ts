// The debug mode: a set of developer tools that only the address turns on
// (`?debug`, any value but the ones below) and that the tab then remembers,
// so that it survives navigation inside the app and reloads of that tab.
export const DEBUG_PARAM = "debug";

// The values of the parameter that turn the mode off, compared lowercased.
export const DEBUG_OFF_VALUES = ["0", "false", "off"] as const;

// What the tab's storage holds while the mode is on.
export const DEBUG_STORAGE_KEY = "mypolitics:debug";
export const DEBUG_ON = "1";

// The orientation source of auto-fill that is no orientation: a random answer
// to every question.
export const RANDOM_FILL_SOURCE = "random";

// The scopes of auto-fill (`FillScope`).
export const FILL_SCOPES = ["remaining", "all"] as const;
