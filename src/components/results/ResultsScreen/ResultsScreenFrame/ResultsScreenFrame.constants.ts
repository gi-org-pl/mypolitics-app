// The column the sheet of a result stands in: one centred sheet, never wider
// than the two columns of the design need, with 16 px at its sides and more
// room under it than over it. It stands over the background of the section.
export const RESULTS_COLUMN_CLASS_NAME =
  "relative mx-auto box-content max-w-178 px-4 pt-4 pb-8 md:pt-8 md:pb-24";

// How strongly the picture behind the sheet stands out from its light base,
// against the example results of the landing page (1): a glow of the quiz's
// colours that leaves the eye on the result. At 0.35 a shape stands at most
// 1.04:1 in luminance from the base (1.12:1 at full strength), so the colours
// show as a tint rather than as shapes.
export const RESULTS_GLOW_INTENSITY = 0.35;
