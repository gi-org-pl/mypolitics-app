import type { LinkedPerson } from "@/types/comparison";

import {
  type ComparisonState,
  ComparisonStatus,
} from "../../ResultsComparison.types";

// Everyone of a running comparison with friends, as a link of it carries
// them: the result of the page first, then every friend in the order they
// were added, each identifier in lower case and with the name it goes by
// here when it was given one. None while no comparison with friends runs.
export const toComparisonPeople = (
  state: ComparisonState,
  resultId: string,
): LinkedPerson[] => {
  if (state.status !== ComparisonStatus.Comparing || state.friends.length === 0)
    return [];

  return [resultId, ...state.friends.map(({ result }) => result.id)].map(
    (id) => {
      const lower = id.toLowerCase();
      const name = state.stored?.people.find(
        (person) => person.resultId === lower,
      )?.name;

      return name ? { resultId: lower, name } : { resultId: lower };
    },
  );
};
