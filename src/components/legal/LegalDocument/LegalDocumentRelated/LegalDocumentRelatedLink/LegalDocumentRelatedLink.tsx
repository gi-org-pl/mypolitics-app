import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";

import type { LegalDocumentLink } from "../LegalDocumentRelated.types";

// One other legal document, as a link to its page.
export const LegalDocumentRelatedLink = ({
  label,
  href,
}: Pick<LegalDocumentLink, "label" | "href">) => {
  const { i18n } = useLingui();

  return (
    <li>
      <Link to={href} className={TEXT_LINK_CLASS_NAME}>
        {i18n._(label)}
      </Link>
    </li>
  );
};
