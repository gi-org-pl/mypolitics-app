import { i18n } from "@lingui/core";
import type { MetaArgs } from "react-router";

import { SITE_NAME } from "@/constants/document";
import { EDITOR_LANDING_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { PageHead } from "@/types/document";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { toBreadcrumbJsonLd } from "@/utils/structured-data/toBreadcrumbJsonLd";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";

// The head of a landing page of the editor: its own title and description,
// its canonical address, and the structured data of the organisation, of the
// page and of the trail from home - through the general page for the page
// of one kind of author.
export const getEditorLandingPageMeta = (
  head: PageHead,
  path: string,
  matches: MetaArgs["matches"],
) => {
  const name = i18n._(head.title);
  const description = i18n._(head.description);
  const trail = [
    { name: SITE_NAME, path: PATHS.home },
    ...(path === PATHS.editorLanding
      ? []
      : [
          {
            name: i18n._(EDITOR_LANDING_HEAD.title),
            path: PATHS.editorLanding,
          },
        ]),
    { name, path },
  ];

  return getPageMeta(
    {
      head,
      path,
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd({ name, description, path }),
        toBreadcrumbJsonLd(trail),
      ],
    },
    matches,
  );
};
