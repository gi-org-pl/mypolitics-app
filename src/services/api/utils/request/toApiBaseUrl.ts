import { DEFAULT_API_URL } from "@/constants/api";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

// The base address of the API: the one the build names (VITE_API_URL), or
// the default when it names none.
export const toApiBaseUrl = (configured?: string): string =>
  toTrimmedText(configured) ?? DEFAULT_API_URL;
