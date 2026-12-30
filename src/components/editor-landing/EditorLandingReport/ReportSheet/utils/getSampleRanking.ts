import type { RankedEntry } from "@/components/results/RankedRow/RankedRow.types";
import type { Survey } from "@/types/survey";

import { SAMPLE_SHARES } from "../ReportSheet.constants";

// The results of the quiz with the sample's shares of people, the most
// frequent first. The poles of the axes are not results, so they are left
// out.
export const getSampleRanking = ({
  orientations,
}: Pick<Survey, "orientations">): RankedEntry[] =>
  orientations
    .filter(({ type }) => type !== "compass")
    .slice(0, SAMPLE_SHARES.length)
    .map((orientation, index) => ({
      orientation,
      value: SAMPLE_SHARES[index],
    }));
