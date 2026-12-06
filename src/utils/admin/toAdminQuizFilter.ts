import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilter } from "@/types/admin";

// The filter named in the address, or the default - what waits for a review
// - for none or one the panel does not have.
export const toAdminQuizFilter = (value: string | null): AdminQuizFilter =>
  ADMIN_QUIZ_FILTERS.find((filter) => filter.id === value)?.id ??
  ADMIN_QUIZ_FILTERS[0].id;
