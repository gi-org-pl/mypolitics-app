import { useLingui } from "@lingui/react/macro";
import { useId, useRef, useState } from "react";

import { GLOSSARY_ENTRIES } from "@/constants/glossary";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { filterGlossary } from "@/utils/glossary/filterGlossary";

// The drawer's search and the entries it lists, the ids of its name and of
// the entry it was opened on, and its focus: kept inside while open, given
// back to what opened it when closed.
export const useGlossaryDrawer = (onClose: () => void) => {
  const { i18n } = useLingui();
  const dialogRef = useRef<HTMLElement>(null);
  const headingId = useId();
  const openedId = useId();
  const [search, setSearch] = useState("");

  return {
    dialogRef,
    headingId,
    openedId,
    search,
    setSearch,
    entries: filterGlossary(GLOSSARY_ENTRIES, search, (message) =>
      i18n._(message),
    ),
    onKeyDown: useDialogFocus(dialogRef, onClose),
  };
};
