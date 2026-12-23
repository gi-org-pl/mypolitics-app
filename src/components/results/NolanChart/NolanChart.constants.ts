import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { NolanAxisDirection, NolanPoleSide } from "@/types/results";

// What a cap explains, by the direction its side moves the taker on the map.
export const SIDE_TITLES: Record<
  NolanAxisDirection,
  Record<NolanPoleSide, MessageDescriptor>
> = {
  horizontal: {
    start: msg`Co przesuwa Cię w lewo`,
    end: msg`Co przesuwa Cię w prawo`,
  },
  vertical: {
    start: msg`Co przesuwa Cię w dół`,
    end: msg`Co przesuwa Cię w górę`,
  },
};
