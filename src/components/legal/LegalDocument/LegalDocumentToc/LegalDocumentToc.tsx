import { Trans, useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TURN_CLASS_NAME } from "@/constants/motion";

import type { LegalDocumentTocProps } from "./LegalDocumentToc.types";

const TOC_TITLE_CLASS_NAME = "text-base leading-normal font-bold";

// The table of contents: one link per heading of the document, to its
// anchor; the parts of a section are indented. On a phone it is folded
// behind a button, so the text starts on the first screen; from the `md`
// width up it is always open and stays in view while the page scrolls. It
// is left out of print.
export const LegalDocumentToc = ({ headings }: LegalDocumentTocProps) => {
  const { t } = useLingui();
  const listId = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      aria-label={t`Spis treści`}
      className="w-full rounded-lg border border-[#d4e1e4] p-4 md:sticky md:top-6 md:max-h-[calc(100dvh-3rem)] md:overflow-y-auto print:hidden"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        className={`flex w-full items-center justify-between gap-2 rounded-sm text-left md:hidden ${TOC_TITLE_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Trans>Spis treści</Trans>
        <img
          src={chevronDownIcon}
          alt=""
          className={`size-4 shrink-0 ${TURN_CLASS_NAME} ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <p
        aria-hidden="true"
        className={`hidden md:block ${TOC_TITLE_CLASS_NAME}`}
      >
        <Trans>Spis treści</Trans>
      </p>

      <ul
        id={listId}
        className={`mt-3 flex-col gap-2 text-sm leading-normal md:flex ${isOpen ? "flex" : "hidden"}`}
      >
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level > 2 ? "pl-4" : ""}>
            <a
              href={`#${heading.id}`}
              className={`rounded-sm underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
