import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import playIcon from "@/assets/icons/play.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { EditorTryLinkProps } from "./EditorTryLink.types";

// "Wypróbuj": the questionnaire on the draft. A 40 px round button with the
// play sign on a phone, a pill with its name on a computer.
export const EditorTryLink = ({ to, className = "" }: EditorTryLinkProps) => (
  <Link
    to={to}
    className={`flex size-10 shrink-0 items-center justify-center gap-2 rounded-full border border-gi-dark-ash bg-white text-base leading-4.75 font-bold text-gi-primary hover:bg-gi-ash md:w-auto md:px-4 ${FOCUS_CLASS_NAME} ${className}`}
  >
    <span
      aria-hidden
      className={`${LINK_ICON_MASK_CLASS_NAME} h-3 w-2.5 mask-contain`}
      style={getIconMaskStyle(playIcon)}
    />
    <span className="sr-only md:not-sr-only">
      <Trans>Wypróbuj</Trans>
    </span>
  </Link>
);
