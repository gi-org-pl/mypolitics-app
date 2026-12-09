import { useEffect } from "react";

import type { AdminFailure, AdminListPosition } from "@/types/admin";

// An address with a page past the last one (an old or edited link) gets an
// empty page from the API: a list of the panel then moves to its last page,
// or to the first when it has nothing at all, instead of saying it is empty.
// Only the reading of that very page counts, not the one still shown while
// the next is read.
export const useLastListPage = (
  outcome:
    | { kind: "listed"; page: AdminListPosition }
    | AdminFailure
    | undefined,
  page: number,
  onPage: (page: number) => void,
) => {
  const read = outcome?.kind === "listed" ? outcome.page : undefined;
  const last = read ? Math.max(read.totalPages, 1) : page;
  const lastPage = read && read.page === page && last < page ? last : undefined;

  useEffect(() => {
    if (lastPage !== undefined) onPage(lastPage);
  }, [lastPage, onPage]);
};
