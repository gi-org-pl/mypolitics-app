import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";
import { COMPARISON_LINK_KEY_PREFIX } from "@/constants/storage";
import {
  ComparisonMode,
  type LinkedPerson,
  type StoredComparison,
} from "@/types/comparison";
import type { JsonStorage } from "@/types/storage";
import { createLinkedComparison } from "@/utils/comparison/link/createLinkedComparison";
import { encodeComparisonLink } from "@/utils/comparison/link/encodeComparisonLink";
import { mergeComparisonLink } from "@/utils/comparison/link/mergeComparisonLink";
import { isOwnResult } from "@/utils/comparison/own-results/isOwnResult";
import { createStoredComparison } from "@/utils/comparison/people/createStoredComparison";
import { getFriendLimit } from "@/utils/comparison/people/getFriendLimit";
import { readStoredComparison } from "@/utils/comparison/people/readStoredComparison";

// Where the comparison of a result is kept, and what the tab starts from.
export interface ComparisonSetup {
  key: string; // what the comparison is kept under
  stored?: StoredComparison; // the comparison to run again. Absent = none
  isLinkMerged: boolean; // the people of a link were added to the comparison this browser keeps for its own result
}

// The comparison a result is opened with. Without a link, the one this
// browser keeps for the result. With a link, on a result handed in from this
// browser, that comparison with the people of the link added: the viewer is
// "you". With a link anyone else opened, the people of the link with the
// result of the page first, nobody being "you" - kept under the link, apart
// from the comparisons of the results of this browser, its people under the
// names of the link until the viewer renames them.
export const getComparisonSetup = (
  storage: JsonStorage<unknown>,
  resultId: string,
  linkPeople?: readonly LinkedPerson[],
): ComparisonSetup => {
  const takerId = resultId.toLowerCase();
  const taker = linkPeople?.find((person) => person.resultId === takerId);
  const others =
    linkPeople?.filter((person) => person.resultId !== takerId) ?? [];

  if (others.length === 0) {
    return {
      key: resultId,
      stored: readStoredComparison(storage, resultId),
      isLinkMerged: false,
    };
  }

  if (isOwnResult(storage, resultId)) {
    const kept =
      readStoredComparison(storage, resultId) ??
      createStoredComparison(ComparisonMode.Friend);

    return {
      key: resultId,
      stored: mergeComparisonLink(
        { ...kept, mode: ComparisonMode.Friend },
        others,
        getFriendLimit(true),
      ),
      isLinkMerged: true,
    };
  }

  const people = [taker ?? { resultId: takerId }, ...others].slice(
    0,
    MAX_COMPARED_PEOPLE,
  );
  const key = `${COMPARISON_LINK_KEY_PREFIX}${encodeComparisonLink(
    people.map((person) => person.resultId),
  )}`;

  return {
    key,
    stored:
      readStoredComparison(storage, key) ?? createLinkedComparison(people),
    isLinkMerged: false,
  };
};
