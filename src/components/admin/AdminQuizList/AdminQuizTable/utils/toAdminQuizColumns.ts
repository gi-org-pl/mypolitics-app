import type { AdminQuizColumns } from "../AdminQuizTable.types";

// The grid of the table: each column with the name its cells ask for.
export const toAdminQuizColumns = ({
  hasStatus,
  hasSender,
  hasCards,
}: AdminQuizColumns): string =>
  [
    "[quiz] minmax(0, 1fr)",
    "[versions] 4rem",
    ...(hasStatus ? ["[status] 9.75rem"] : []),
    ...(hasSender ? ["[sender] 11rem"] : []),
    "[tags] 9.5rem",
    ...(hasCards ? ["[questions] 3rem", "[takers] 4.5rem"] : []),
    "[date] 5.5rem",
  ].join(" ");
