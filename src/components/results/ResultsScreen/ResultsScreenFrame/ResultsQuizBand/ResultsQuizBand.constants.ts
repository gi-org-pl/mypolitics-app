// The height of the band: its short start with 12 px over and under it on a
// phone (72 px), and 24 px around the 56 px pill from the tablet up (104 px).
// The column of the band measures its content box, so the least height of
// its content is the start's; a long name that wraps makes the band taller.
export const RESULTS_BAND_CLASS_NAME = "min-h-12 py-3 md:min-h-14 md:py-6";

// The empty band of a result on its way: the whole height of the band, so
// nothing moves when the quiz arrives.
export const RESULTS_BAND_PLACEHOLDER_CLASS_NAME = "h-18 md:h-26";
