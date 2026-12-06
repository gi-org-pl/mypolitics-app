import {
  DEBUG_OFF_VALUES,
  DEBUG_ON,
  DEBUG_PARAM,
  DEBUG_STORAGE_KEY,
} from "@/constants/debug";
import type { TextStorage } from "@/types/storage";
import { isOneOf } from "@/utils/array/isOneOf";

// Whether the debug mode is on. The parameter of the address decides when it
// is there - any value turns the mode on, except an off value - and the
// storage of the tab when it is not.
export const readDebugMode = (
  search: string,
  storage?: TextStorage,
): boolean => {
  const value = new URLSearchParams(search).get(DEBUG_PARAM);

  if (value !== null) {
    return !isOneOf(DEBUG_OFF_VALUES, value.trim().toLowerCase());
  }

  return storage?.getItem(DEBUG_STORAGE_KEY) === DEBUG_ON;
};
