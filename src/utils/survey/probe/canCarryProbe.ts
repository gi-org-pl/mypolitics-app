import {
  NO_RESEARCH_PROBE_TAG,
  RESEARCH_PROBE_TAG,
} from "@/constants/research-probe";
import type { Survey } from "@/types/survey";

// Whether the survey of a study may be offered in this quiz: in every quiz but
// the survey of a study itself and the ones tagged to go without it.
export const canCarryProbe = ({ tags }: Pick<Survey, "tags">): boolean =>
  !tags?.some(
    (tag) => tag === RESEARCH_PROBE_TAG || tag === NO_RESEARCH_PROBE_TAG,
  );
