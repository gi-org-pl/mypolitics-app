import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import type { AdminQuizFilters } from "@/types/admin";

// The query of the quiz list: the filter, the topic, the search and the
// page, each left out when it is the default, so the plain address is the
// first page of what waits.
export const toAdminQuizParams = ({
  filter,
  tag,
  search,
  page,
}: AdminQuizFilters): URLSearchParams => {
  const params = new URLSearchParams();

  if (filter !== ADMIN_QUIZ_FILTERS[0].id) params.set("status", filter);
  if (tag) params.set("temat", tag);
  if (search) params.set("q", search);
  if (page > 1) params.set("page", String(page));

  return params;
};
