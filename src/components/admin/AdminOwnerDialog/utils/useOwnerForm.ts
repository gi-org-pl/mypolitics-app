import { useState } from "react";

import {
  type AccountSearch,
  useOwnerSearch,
} from "@/utils/admin/quizzes/useOwnerSearch";

// What the owner dialog holds: the search and the accounts it finds, the
// account chosen and the reason. A new search keeps the choice only while
// the chosen account is still among the results.
export const useOwnerForm = (searchAccounts?: AccountSearch) => {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string>();
  const [reason, setReason] = useState("");
  const results = useOwnerSearch(search, searchAccounts);
  const isSelectedListed =
    results.kind === "listed" &&
    results.accounts.some(({ id }) => id === selectedId);

  return {
    search,
    setSearch,
    results,
    selectedId: isSelectedListed ? selectedId : undefined,
    select: setSelectedId,
    reason,
    setReason,
  };
};
