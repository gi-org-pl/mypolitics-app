import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilter } from "@/types/admin";

// The query of the quiz list: the filter and the search, each left out when
// it is the default, so the plain address is the list of what waits.
export const toAdminQuizParams = (
  filter: AdminQuizFilter,
  search: string,
): URLSearchParams => {
  const params = new URLSearchParams();

  if (filter !== ADMIN_QUIZ_FILTERS[0].id) params.set("status", filter);
  if (search) params.set("q", search);

  return params;
};
