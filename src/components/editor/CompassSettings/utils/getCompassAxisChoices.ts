import type { CompassSettingsAxis } from "../CompassSettings.types";

// The axes a side of the compass may show: those of its kind, without the
// one the other side shows.
export const getCompassAxisChoices = (
  axes: readonly CompassSettingsAxis[],
  kind: string,
  otherId?: string,
): CompassSettingsAxis[] =>
  axes.filter((axis) => axis.kind === kind && axis.id !== otherId);
