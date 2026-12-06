import type { SummaryPeopleSize } from "./SummaryPeople.types";

// The place for one more person is as large as a person.
export const ADD_PLACE_SIZE_CLASS_NAMES: Record<SummaryPeopleSize, string> = {
  small: "size-10",
  regular: "size-12",
};
