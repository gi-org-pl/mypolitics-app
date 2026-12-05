import { MAX_COMPARED_PEOPLE } from "@/constants/comparison";

// How many others a comparison can have: one place fewer when the taker is
// in it. A comparison opened from a link may have nobody as the taker.
export const getFriendLimit = (hasTaker: boolean): number =>
  hasTaker ? MAX_COMPARED_PEOPLE - 1 : MAX_COMPARED_PEOPLE;
