import { ADMIN_QUIZ_FILTERS } from "@/constants/admin";
import { QUERY_PARAMS } from "@/constants/query-params";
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

  if (filter !== ADMIN_QUIZ_FILTERS[0].id)
    params.set(QUERY_PARAMS.adminStatus, filter);
  if (tag) params.set(QUERY_PARAMS.adminTopic, tag);
  if (search) params.set(QUERY_PARAMS.adminSearch, search);
  if (page > 1) params.set(QUERY_PARAMS.adminPage, String(page));

  return params;
};
