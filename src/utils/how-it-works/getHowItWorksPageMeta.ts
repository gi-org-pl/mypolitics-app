import { i18n } from "@lingui/core";
import type { MetaArgs } from "react-router";

import { SITE_NAME } from "@/constants/document";
import { HOW_IT_WORKS_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { toBreadcrumbJsonLd } from "@/utils/structured-data/toBreadcrumbJsonLd";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";

// The head of the page about the algorithm: its title and description, its
// canonical address, and the structured data of the organisation, the page
// and the trail from home.
export const getHowItWorksPageMeta = (matches: MetaArgs["matches"]) => {
  const path = PATHS.howItWorks;
  const name = i18n._(HOW_IT_WORKS_HEAD.title);
  const description = i18n._(HOW_IT_WORKS_HEAD.description);

  return getPageMeta(
    {
      head: HOW_IT_WORKS_HEAD,
      path,
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd({ name, description, path }),
        toBreadcrumbJsonLd([
          { name: SITE_NAME, path: PATHS.home },
          { name, path },
        ]),
      ],
    },
    matches,
  );
};
