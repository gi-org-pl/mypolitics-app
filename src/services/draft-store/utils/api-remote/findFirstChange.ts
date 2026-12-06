import { isDeepEqual } from "@/utils/object/isDeepEqual";

// The index from which two lists differ - in an item or in their order -;
// the length of the new list when it is the old one, cut short or not. The API keeps the
// order a list was written in, so everything from here on is written again.
export const findFirstChange = <T>(sent: T[], next: T[]): number => {
  const index = next.findIndex((item, at) => !isDeepEqual(item, sent[at]));

  return index === -1 ? next.length : index;
};
