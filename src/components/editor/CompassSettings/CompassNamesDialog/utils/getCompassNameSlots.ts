import { LABEL_KEY_PREFIX, RESULT_MODULE_KEYS } from "@/constants/results";

// Every name of the map, without the prefix of its key ("centre",
// "topLeftModerate", ...), as the results configuration lists them.
export const getCompassNameSlots = (): string[] =>
  RESULT_MODULE_KEYS.nolan_chart
    .filter((key) => key.startsWith(LABEL_KEY_PREFIX))
    .map((key) => key.slice(LABEL_KEY_PREFIX.length));
