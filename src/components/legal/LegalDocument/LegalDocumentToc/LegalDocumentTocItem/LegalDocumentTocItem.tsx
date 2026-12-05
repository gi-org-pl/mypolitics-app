import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { LegalHeading } from "@/types/legal";

// One entry of the table of contents: a link to the anchor of a heading.
// The part of a section is indented under it.
export const LegalDocumentTocItem = ({ id, text, level }: LegalHeading) => (
  <li className={level > 2 ? "pl-4" : ""}>
    <a
      href={`#${id}`}
      className={`rounded-sm underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
    >
      {text}
    </a>
  </li>
);
