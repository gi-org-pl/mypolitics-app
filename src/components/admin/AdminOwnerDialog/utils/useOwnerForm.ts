import { useState } from "react";

import {
  type AccountSearch,
  useOwnerSearch,
} from "@/utils/admin/quizzes/useOwnerSearch";

// What the owner dialog holds: the search and the accounts it finds, the
// choice - an account, or no owner at all - and the reason. A new search
// keeps a chosen account only while it is still among the results; no owner
// stays chosen whatever is typed.
export const useOwnerForm = (searchAccounts?: AccountSearch) => {
  const [search, setSearch] = useState("");
  const [choice, setChoice] = useState<
    { kind: "account"; id: string } | { kind: "none" }
  >();
  const [reason, setReason] = useState("");
  const results = useOwnerSearch(search, searchAccounts);
  const selectedId = choice?.kind === "account" ? choice.id : undefined;
  const isSelectedListed =
    results.kind === "listed" &&
    results.accounts.some(({ id }) => id === selectedId);

  return {
    search,
    setSearch,
    results,
    selectedId: isSelectedListed ? selectedId : undefined,
    isNoneSelected: choice?.kind === "none",
    select: (id: string) => setChoice({ kind: "account", id }),
    selectNone: () => setChoice({ kind: "none" }),
    reason,
    setReason,
  };
};
