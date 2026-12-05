import type { MetaDescriptor } from "react-router";

import { SITE_NAME } from "@/constants/document";
import { LEGAL_DOCUMENT_PATHS } from "@/constants/legal";
import { PATHS } from "@/constants/paths";
import type { MetaMatch } from "@/types/document";
import type { LegalDocumentKind } from "@/types/legal";
import { toPageMeta } from "@/utils/document/toPageMeta";
import { withParentMeta } from "@/utils/document/withParentMeta";
import { toBreadcrumbJsonLd } from "@/utils/structured-data/toBreadcrumbJsonLd";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";

import { getLegalDocument } from "./getLegalDocument";

// The head tags of the page of a legal document, on top of those of the
// app: its title and description from the front matter, its address, and
// its structured data (the organisation, the page, the trail from home).
// The pages are indexed (decision of the owner, #219). `meta` runs outside
// the components, so the document is the one in the default language.
export const getLegalPageMeta = (
  kind: LegalDocumentKind,
  matches: ReadonlyArray<MetaMatch | undefined>,
): MetaDescriptor[] => {
  const { title, description } = getLegalDocument(kind);
  const path = LEGAL_DOCUMENT_PATHS[kind];

  return withParentMeta(
    matches,
    toPageMeta({
      title,
      description,
      path,
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd({ name: title, description, path }),
        toBreadcrumbJsonLd([
          { name: SITE_NAME, path: PATHS.home },
          { name: title, path },
        ]),
      ],
    }),
  );
};
