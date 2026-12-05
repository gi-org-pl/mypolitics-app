import {
  type DrawnPerson,
  PersonKind,
  type StoredComparison,
} from "@/types/comparison";
import { getFriendLetter } from "@/utils/comparison/people/getFriendLetter";
import { getPersonTint } from "@/utils/comparison/people/getPersonTint";

import type { FriendNamer } from "../../ResultsComparison.types";

// Who the result of the page is in a comparison opened from a link by
// someone who is not in it: one of the people of the link, kept with the
// others - a friend by the name given here or their default one, in the tint
// of their slot. Nothing when the comparison does not keep that result: it is
// then the viewer's, "you".
export const toLinkedTaker = (
  stored: StoredComparison,
  takerId: string,
  nameFriend: FriendNamer,
): DrawnPerson | undefined => {
  const id = takerId.toLowerCase();
  const person = stored.people.find(({ resultId }) => resultId === id);

  return person
    ? {
        id: takerId,
        kind: PersonKind.Friend,
        name: person.name ?? nameFriend(getFriendLetter(stored, person)),
        color: getPersonTint(person),
      }
    : undefined;
};
