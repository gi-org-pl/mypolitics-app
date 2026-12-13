import { useEffect, useState } from "react";

import { getLibraryAssets } from "@/services/asset-library/client/getLibraryAssets";
import type { LibraryAssetsState, LibraryKind } from "@/types/asset-library";

// The assets of a kind of the library for a view: loading until the
// manifest is read (once for the whole app while its cache lasts), then
// ready or failed. `retry` reads it again after a failure.
export const useLibraryAssets = (
  kind: LibraryKind,
): LibraryAssetsState & { retry: () => void } => {
  const [state, setState] = useState<LibraryAssetsState>({
    status: "loading",
  });
  const [attempt, setAttempt] = useState(0);

  // Each new attempt is a dependency, so it reads the manifest again.
  useEffect(() => {
    let isCurrent = true;

    setState({ status: "loading" });
    getLibraryAssets(kind).then((result) => {
      if (!isCurrent) return;
      setState(
        result.ok
          ? { status: "ready", assets: result.assets }
          : { status: "failed" },
      );
    });

    return () => {
      isCurrent = false;
    };
  }, [kind, attempt]);

  return { ...state, retry: () => setAttempt((count) => count + 1) };
};
