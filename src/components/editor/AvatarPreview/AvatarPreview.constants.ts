import type { CompassMapPoint } from "@/components/shared/CompassMap/CompassMap.types";
import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";

// The made-up result the avatar is shown in: a match in the header, a
// value in the ranking, a place on the compass.
export const PREVIEW_CONFIDENCE = 86;
export const PREVIEW_RANKING_VALUE = 72;
export const PREVIEW_COMPASS_POINT: CompassMapPoint = { x: 0.45, y: 0.45 };
export const PREVIEW_COMPASS_QUADRANTS = DEFAULT_COMPASS_QUADRANTS;

// The sizes the avatar is drawn at, as the app draws it.
export const PREVIEW_SIZES = [96, 48, 32] as const;

// A place the avatar is shown in: a white card on the grey of the preview.
export const PREVIEW_CARD_CLASS_NAME = "rounded-2xl bg-white p-3";
