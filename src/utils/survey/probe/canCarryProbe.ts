import { RESEARCH_PROBE_TAG } from "@/constants/research-probe";
import type { Survey } from "@/types/survey";

// Whether the survey of a study may be offered in this quiz: in every quiz but
// the survey of a study itself.
export const canCarryProbe = ({ tags }: Pick<Survey, "tags">): boolean =>
  !tags?.includes(RESEARCH_PROBE_TAG);
