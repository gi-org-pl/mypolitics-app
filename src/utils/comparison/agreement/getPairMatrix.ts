import type { PairAgreement, PairMatrixCell } from "@/types/comparison";
import { isNumber } from "@/utils/number/isNumber";

import { getAgreementLevel } from "./getAgreementLevel";

// The matrix of pairs of a comparison of `count` people: each pair once, as
// the lower triangle. Row `r` belongs to the person `r + 1` and holds one cell
// for each person before them, in the order of the comparison. A pair missing
// from the given ones, or one with no score, is a cell with no score and no
// level. With fewer than two people there is no row.
export const getPairMatrix = (
  pairs: readonly PairAgreement[],
  count: number,
): PairMatrixCell[][] =>
  Array.from({ length: Math.max(count - 1, 0) }, (_, row) => {
    const second = row + 1;

    return Array.from({ length: second }, (__, first) => {
      const score = pairs.find(
        (pair) => pair.first === first && pair.second === second,
      )?.score;

      return isNumber(score)
        ? { first, second, score, level: getAgreementLevel(score) }
        : { first, second };
    });
  });
