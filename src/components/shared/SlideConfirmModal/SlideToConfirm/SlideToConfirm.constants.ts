// The gap between the track's edge and the knob, in px (V8: the 40 px knob
// sits 4 px inside the 48 px track).
export const SLIDE_INSET = 4;

// The knob is 40 px round; the trail behind it starts under it.
export const SLIDE_KNOB_SIZE = 40;

// Let go past this share of the way, the knob goes on to the end and
// deletes; before it, the knob slides back.
export const SLIDE_CONFIRM_SHARE = 0.9;

// One press of an arrow key moves the knob this share of the way.
export const SLIDE_KEY_STEP_SHARE = 0.25;
