import type { CSSProperties } from "react";
import { AdminQuizRow } from "./AdminQuizRow/AdminQuizRow";
import type { AdminQuizTableProps } from "./AdminQuizTable.types";
import { AdminQuizTableHead } from "./AdminQuizTableHead/AdminQuizTableHead";
import { toAdminQuizColumns } from "./utils/toAdminQuizColumns";

// The quizzes in columns on a wide screen, where the heads order them, and
// as stacked rows below it. The rows share the widths of the columns through
// a variable. What waits for a review has one status, so that tab has the
// column only for the quizzes with more versions, which may have others.
export const AdminQuizTable = ({
  rows,
  tab,
  sort,
  hasCards,
  senders,
  onSortChange,
}: AdminQuizTableProps) => {
  const isStatusShown = tab !== "in-review";
  const columns = {
    hasStatus:
      isStatusShown || rows.some(({ project }) => project.versions.length > 1),
    hasSender: senders !== undefined,
    hasCards,
  };

  return (
    <div
      className="rounded-[20px] border border-gi-dark-ash"
      style={{ "--columns": toAdminQuizColumns(columns) } as CSSProperties}
    >
      <AdminQuizTableHead
        columns={columns}
        sort={sort}
        onSortChange={onSortChange}
      />
      <ul>
        {rows.map((row) => (
          <AdminQuizRow
            key={row.project.key}
            row={row}
            isStatusShown={isStatusShown}
            senders={senders}
          />
        ))}
      </ul>
    </div>
  );
};
