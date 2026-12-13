import type { AxiosInstance } from "axios";

import { LIBRARY_MANIFEST_MAX_AGE_MS } from "@/constants/asset-library";
import { readLibraryManifest } from "@/services/asset-library/utils/readLibraryManifest";
import type { LibraryAssetsResult, LibraryKind } from "@/types/asset-library";

interface CachedRead {
  readAt: number;
  result: Promise<LibraryAssetsResult>;
}

// A reader of the assets of a kind: the manifest of the kind is read once and
// its assets are given again for as long as the manifest's own cache allows,
// so a picker opened many times sends one request. Two reads at once share
// one request. A failed read is not kept, so the next one tries again. Never
// rejects.
export const createLibraryAssetsLoader = (
  http: AxiosInstance,
  now: () => number = Date.now,
) => {
  const cache = new Map<LibraryKind, CachedRead>();

  const read = async (kind: LibraryKind): Promise<LibraryAssetsResult> => {
    try {
      const { data } = await http.get<unknown>(`${kind}.json`);
      const assets = readLibraryManifest(data, kind);

      return assets ? { ok: true, assets } : { ok: false };
    } catch {
      return { ok: false };
    }
  };

  return (kind: LibraryKind): Promise<LibraryAssetsResult> => {
    const cached = cache.get(kind);

    if (cached && now() - cached.readAt < LIBRARY_MANIFEST_MAX_AGE_MS) {
      return cached.result;
    }

    const result = read(kind).then((outcome) => {
      if (!outcome.ok && cache.get(kind)?.result === result) {
        cache.delete(kind);
      }

      return outcome;
    });

    cache.set(kind, { readAt: now(), result });

    return result;
  };
};
