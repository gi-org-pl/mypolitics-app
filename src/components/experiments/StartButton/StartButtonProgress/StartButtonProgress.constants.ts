// The six colours of the quiz family in the order of the colour logomark -
// row by row, the axis piece and then the position piece - each with the
// delay that makes the segments come one after another, 50 ms apart, like
// six answered questions. The delay is the one of the pointed-at state, so
// the segments go away together.
export const SEGMENTS: readonly { color: string; delay: string }[] = [
  {
    color: "bg-mp-red stroke-mp-red",
    delay: "group-hover:delay-0 group-focus-visible:delay-0",
  },
  {
    color: "bg-mp-green stroke-mp-green",
    delay: "group-hover:delay-50 group-focus-visible:delay-50",
  },
  {
    color: "bg-mp-grey-blue stroke-mp-grey-blue",
    delay: "group-hover:delay-100 group-focus-visible:delay-100",
  },
  {
    color: "bg-mp-orange stroke-mp-orange",
    delay: "group-hover:delay-150 group-focus-visible:delay-150",
  },
  {
    color: "bg-mp-purple stroke-mp-purple",
    delay: "group-hover:delay-200 group-focus-visible:delay-200",
  },
  {
    color: "bg-mp-turquoise stroke-mp-turquoise",
    delay: "group-hover:delay-250 group-focus-visible:delay-250",
  },
];

// The round button: a ring of six arcs around it, 68 px across, so it stays
// clear of the focus outline (2 px wide, 2 px off the 48 px disc, 56 px
// across at its outer edge). The ring grows a
// little into place while its arcs light up, and turns by one arc - one
// answer on - while the button is pressed. It only scales and turns, so
// nothing around it moves.
export const RING_SIZE = 68;
export const RING_RADIUS = 32.5;
export const RING_STROKE_WIDTH = 3;
// Each arc is 46 of the 60 degrees of its sixth; the round ends take about
// 6 degrees of the 14 left, which leaves a clear gap between two arcs.
export const ARC_DASH_ARRAY = "46 314";
export const ARC_START_DEGREES = -83;

export const RING_CLASS_NAME =
  "pointer-events-none absolute -top-2.5 -left-2.5 size-17 scale-90 transition-[scale,rotate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100 group-focus-visible:scale-100 group-active:rotate-60 group-active:duration-150 forced-colors:hidden";

export const ARC_CLASS_NAME =
  "fill-none opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-visible:opacity-100";

// The pill: a thin bar of six segments under its word and triangle, like the
// progress of the questionnaire; each segment grows from its left end.
export const STRIP_CLASS_NAME =
  "pointer-events-none absolute inset-x-6 bottom-2 flex h-1 gap-0.5 forced-colors:hidden";

export const STRIP_SEGMENT_CLASS_NAME =
  "h-full flex-1 origin-left scale-x-0 rounded-full transition-[scale] duration-150 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100";

// The triangle steps forward while pointed at, and further when pressed.
export const ICON_CLASS_NAME =
  "relative ml-0.5 transition-[translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 group-active:translate-x-1 group-active:duration-100";
