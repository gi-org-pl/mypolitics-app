import type { StoredComparison } from "@/types/comparison";
import type { SurveyResult } from "@/types/survey";
import { getGroupAgreement } from "@/utils/comparison/agreement/getGroupAgreement";
import { getPairAgreements } from "@/utils/comparison/agreement/getPairAgreements";
import { getFriendLetter } from "@/utils/comparison/people/getFriendLetter";
import { getPersonTint } from "@/utils/comparison/people/getPersonTint";

import type {
  ComparingState,
  ComparisonContext,
  FriendNamer,
} from "../../ResultsComparison.types";
import { toComparingState } from "../transitions/toComparingState";
import { toFriendSide } from "./toFriendSide";
import { toLinkedTaker } from "./toLinkedTaker";

// A comparison with friends: each friend under the name given here or their
// default one, in the tint of their slot, in the order they were added. The
// first friend is the other side the views draw; the score is the agreement
// of the whole group - the mean of its pairs, the taker included - which for
// one friend is the score of the two.
//
// A comparison opened from a link by someone who is not in it keeps the
// result of the page with the others: that result is then a person of the
// link too, by name and tint, and nobody is "you".
export const toFriendsState = (
  results: readonly SurveyResult[],
  stored: StoredComparison,
  context: ComparisonContext,
  nameFriend: FriendNamer,
): ComparingState => {
  const taker = toLinkedTaker(stored, context.result.id, nameFriend);
  const friends = results.map((result) => {
    const person = stored.people.find(
      ({ resultId }) => resultId === result.id.toLowerCase(),
    );

    return person
      ? toFriendSide(
          result,
          person.name ?? nameFriend(getFriendLetter(stored, person)),
          getPersonTint(person),
        )
      : toFriendSide(result, nameFriend());
  });
  const state = toComparingState(friends[0], context);

  return {
    ...state,
    score: getGroupAgreement(
      getPairAgreements(context.survey, [
        context.result.answers,
        ...results.map(({ answers }) => answers),
      ]),
    ),
    friends,
    stored,
    ...(taker && { taker }),
  };
};
