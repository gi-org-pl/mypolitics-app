import type { ComparedPerson, StoredComparison } from "@/types/comparison";

// The friends a kept comparison has: every person of it but the result of
// the page, which a comparison opened from a link keeps with the others.
// Their results are what is read to run it again, in this order.
export const toStoredFriends = (
  stored: StoredComparison,
  takerId: string,
): ComparedPerson[] => {
  const id = takerId.toLowerCase();

  return stored.people.filter(({ resultId }) => resultId !== id);
};
