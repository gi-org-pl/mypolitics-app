import type { MetaDescriptor } from "react-router";

import { LEGAL_DOCUMENT_PATHS } from "@/constants/legal";
import { NOT_FOUND_HEAD } from "@/constants/page-heads";
import type { MetaMatch } from "@/types/document";
import type { LegalDocumentKind } from "@/types/legal";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { getLegalPageMeta } from "@/utils/legal/getLegalPageMeta";

import { getLegacyRedirectTarget } from "./getLegacyRedirectTarget";

// The head tags of a legacy address while it leads away: those of the page
// that replaced it, its canonical address included, so the old address names
// the new one as the page to index. Without the shell's head, which is the
// result's. An address that leads to no legal document gets the not-found
// head, not indexed.
export const getLegacyRedirectMeta = (
  pathname: string,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const target = getLegacyRedirectTarget(pathname);
  const kind = (
    Object.entries(LEGAL_DOCUMENT_PATHS) as [LegalDocumentKind, string][]
  ).find(([, path]) => path === target)?.[0];

  return kind === undefined
    ? getPageMeta({ head: NOT_FOUND_HEAD, noIndex: true }, matches)
    : getLegalPageMeta(kind, matches);
};
