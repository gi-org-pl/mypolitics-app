import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { LegalHeading } from "@/types/legal";

// One entry of the table of contents: a link to the anchor of a heading,
// followed by the router like any other link of the app, which brings the
// heading into view in every browser (a plain fragment link is left to the
// browser, and Firefox and Safari then lose the position). The part of a
// section is indented under it.
export const LegalDocumentTocItem = ({ id, text, level }: LegalHeading) => (
  <li className={level > 2 ? "pl-4" : ""}>
    <Link
      to={`#${id}`}
      className={`rounded-sm underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
    >
      {text}
    </Link>
  </li>
);
