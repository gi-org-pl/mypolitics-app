import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { CompassNameLevel } from "./CompassNamesDialog.types";

// The levels whose names the dialog shows, in the order of the choice.
export const COMPASS_NAME_LEVELS: readonly {
  id: CompassNameLevel;
  label: MessageDescriptor;
}[] = [
  { id: "moderate", label: msg`Umiarkowany` },
  { id: "extreme", label: msg`Skrajny` },
];
