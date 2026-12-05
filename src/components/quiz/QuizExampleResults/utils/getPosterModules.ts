import type { ResolvedModule } from "@/types/results";

import {
  PHONE_MODULE_TYPES,
  POSTER_MODULE_COUNT,
} from "../QuizExampleResults.constants";

// The modules the poster draws: the leading ones of the result, and on a
// phone, folded, only the short ones among them - or the first one, when
// none is short.
export const getPosterModules = (
  modules: readonly ResolvedModule[],
  isFolded: boolean,
): ResolvedModule[] => {
  const leading = modules.slice(0, POSTER_MODULE_COUNT);

  if (!isFolded) return leading;

  const short = leading.filter(({ type }) => PHONE_MODULE_TYPES.includes(type));

  return short.length > 0 ? short : leading.slice(0, 1);
};
