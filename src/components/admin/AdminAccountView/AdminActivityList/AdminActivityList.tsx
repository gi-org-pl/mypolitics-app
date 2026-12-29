import { Pagination } from "@gi-org-pl/athena";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import { AdminLoadError } from "../../AdminLoadError/AdminLoadError";
import { SKELETON_ROW_COUNT } from "./AdminActivityList.constants";
import type { AdminActivityListProps } from "./AdminActivityList.types";

// A list of the sign-ins or the sessions of an account, one page at a time:
// grey rows while a page is read, a retry when it could not be, one line
// when there is nothing. The pages show when there is more than one, as in
// the history.
export const AdminActivityList = <Item,>({
  state,
  loadingLabel,
  emptyText,
  pagesLabel,
  getKey,
  renderItem,
  onPageChange,
  onRetry,
}: AdminActivityListProps<Item>) => {
  if (state.kind === "loading")
    return (
      <ul aria-busy aria-label={loadingLabel} className="flex flex-col gap-2">
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
          <li
            key={index}
            className="h-12 animate-pulse rounded-2xl bg-gi-ash motion-reduce:animate-none"
          />
        ))}
      </ul>
    );

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  const { items, page, totalPages } = state.page;

  return (
    <div className="flex flex-col gap-4">
      {items.length === 0 ? (
        <p className={NOTICE_CARD_CLASS_NAME}>{emptyText}</p>
      ) : (
        <ul className="flex flex-col rounded-3xl border border-gi-dark-ash bg-background px-4">
          {items.map((item) => (
            <li
              key={getKey(item)}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-gi-dark-ash py-3 last:border-b-0"
            >
              {renderItem(item)}
            </li>
          ))}
        </ul>
      )}
      {totalPages > 1 && (
        <Pagination
          aria-label={pagesLabel}
          className="self-center md:self-end"
          page={Math.min(page, totalPages)}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
