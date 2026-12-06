// A name under a cap is the name of a side of the result, so it is written in
// full: it wraps onto more lines in its half of the row instead of being cut.
// A line is 14 px, so that the accents of a line clear the descenders of the
// one above; one line is pulled back to the 12 px of the row.
export const LABEL_CLASS_NAME = "-my-px min-w-0 leading-3.5 wrap-break-word";

// The markers of a group along the bar, in percent of its length: about the
// 22 px of a marker on the bar of a module, and a little room between two.
export const GROUP_MARKER_SIZE = 8;
export const GROUP_MARKER_GAP = 1;

// How close to the end of a fill a marker of a group may stand before it
// would cover the number written there, in percent of the bar.
export const VALUE_CLEARANCE = 10;
