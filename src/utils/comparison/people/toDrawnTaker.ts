import { type DrawnPerson, PersonKind } from "@/types/comparison";

// The person the result of the page is drawn as in a comparison: the person
// of a link given for it - when someone who is not in that link opened it -
// or the viewer, by the word given for "you".
export const toDrawnTaker = (
  youName: string,
  linked?: DrawnPerson,
): DrawnPerson =>
  linked ?? { id: "taker", kind: PersonKind.Taker, name: youName };
