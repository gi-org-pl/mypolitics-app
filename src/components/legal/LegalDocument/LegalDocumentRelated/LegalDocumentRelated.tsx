import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";

import { LEGAL_DOCUMENT_LINKS } from "./LegalDocumentRelated.constants";
import type { LegalDocumentRelatedProps } from "./LegalDocumentRelated.types";

// Links to the other legal documents. The page of how data is processed is
// not in the footer, so this is the way to it from the other two.
export const LegalDocumentRelated = ({ kind }: LegalDocumentRelatedProps) => {
  const { t, i18n } = useLingui();
  const links = LEGAL_DOCUMENT_LINKS.filter((link) => link.kind !== kind);

  return (
    <nav
      aria-label={t`Inne dokumenty`}
      className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-base leading-normal print:hidden"
    >
      <span className="font-bold">
        <Trans>Zobacz też:</Trans>
      </span>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {links.map((link) => (
          <li key={link.kind}>
            <Link to={link.href} className={TEXT_LINK_CLASS_NAME}>
              {i18n._(link.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
