import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { QUERY_PARAMS } from "@/constants/query-params";
import type { AdminQuizFilters } from "@/types/admin-quizzes";

// The query of the panel's quiz list, with everything that is the default
// left out, so the plain address is the first page of what waits.
export const toAdminQuizFilterParams = ({
  tab,
  query,
  topics,
  specialTags,
  types,
  gaps,
  sort,
  page,
}: AdminQuizFilters): URLSearchParams =>
  new URLSearchParams(
    [
      [
        QUERY_PARAMS.adminStatus,
        tab === DEFAULT_ADMIN_QUIZ_FILTERS.tab ? "" : tab,
      ],
      [QUERY_PARAMS.adminSearch, query],
      [QUERY_PARAMS.adminTopic, topics.join(",")],
      [QUERY_PARAMS.adminMark, specialTags.join(",")],
      [QUERY_PARAMS.adminType, types.join(",").toLowerCase()],
      [QUERY_PARAMS.adminGap, gaps.join(",")],
      [
        QUERY_PARAMS.adminSort,
        sort === DEFAULT_ADMIN_QUIZ_FILTERS.sort ? "" : sort,
      ],
      [QUERY_PARAMS.adminPage, page > 1 ? String(page) : ""],
    ].filter(([, value]) => value !== ""),
  );
