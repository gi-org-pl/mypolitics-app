import type { CompassNameLevel } from "../CompassNamesDialog.types";

// How a level ends the name of a slot of the map ("Moderate", "Extreme").
export const toLevelSuffix = (level: CompassNameLevel): string =>
  level === "moderate" ? "Moderate" : "Extreme";
