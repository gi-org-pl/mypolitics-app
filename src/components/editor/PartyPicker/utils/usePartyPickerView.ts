import { useLingui } from "@lingui/react/macro";
import { useMemo, useState } from "react";

import type { LibraryAsset } from "@/types/asset-library";
import { findLibraryAssets } from "@/utils/asset-library/findLibraryAssets";
import { suggestLibraryAssets } from "@/utils/asset-library/suggestLibraryAssets";
import { isBlank } from "@/utils/text/isBlank";

const NO_PARTIES: readonly LibraryAsset[] = [];

// What the party picker shows: the search (empty at first), the parties it
// leaves, and the parties that fit the orientation's name - shown while
// nothing is searched for. The chosen party is the caller's.
export const usePartyPickerView = (
  name: string,
  parties: readonly LibraryAsset[] = NO_PARTIES,
) => {
  const { i18n } = useLingui();
  const [search, setSearch] = useState("");
  const suggested = useMemo(
    () => suggestLibraryAssets(parties, name),
    [parties, name],
  );
  const shown = useMemo(
    () => findLibraryAssets(parties, search, i18n.locale),
    [parties, search, i18n.locale],
  );

  return {
    search,
    setSearch,
    shown,
    suggested: isBlank(search) ? suggested : [],
  };
};
