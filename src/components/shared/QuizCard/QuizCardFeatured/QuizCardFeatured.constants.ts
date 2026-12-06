import type { FeaturedRowTiming } from "./QuizCardFeatured.types";

// The motion of the featured cards (the owner's motion spec, #618): from the
// tablet up the row moves right by the three places of a visible group every
// 5 s, in 900 ms; on a phone by one place every 2.5 s, in 500 ms. The lead is
// also how many orientations wait outside the left edge to come in; the
// picture's classes say the same per width (`QuizCardFeaturedPicture`).
export const FEATURED_ROW_TIMINGS: Record<"phone" | "wide", FeaturedRowTiming> =
  {
    phone: { lead: 1, intervalMs: 2500, durationMs: 500 },
    wide: { lead: 3, intervalMs: 5000, durationMs: 900 },
  };
