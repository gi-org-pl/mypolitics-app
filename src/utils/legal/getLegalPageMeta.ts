import type { MetaDescriptor } from "react-router";

import { LEGAL_DOCUMENT_PATHS } from "@/constants/legal";
import type { MetaMatch } from "@/types/document";
import type { LegalDocumentKind } from "@/types/legal";
import { toPageMeta } from "@/utils/document/toPageMeta";
import { withParentMeta } from "@/utils/document/withParentMeta";

import { getLegalDocument } from "./getLegalDocument";

// The head tags of the page of a legal document, on top of those of the
// app: its title and description from the front matter, and its address.
// The pages are indexed (decision of the owner, #219). `meta` runs outside
// the components, so the document is the one in the default language.
export const getLegalPageMeta = (
  kind: LegalDocumentKind,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const { title, description } = getLegalDocument(kind);

  return withParentMeta(
    matches,
    toPageMeta({ title, description, path: LEGAL_DOCUMENT_PATHS[kind] }),
  );
};
