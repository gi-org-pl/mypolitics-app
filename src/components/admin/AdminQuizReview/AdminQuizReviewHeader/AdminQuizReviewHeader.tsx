import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminQuizHeadline } from "./AdminQuizHeadline/AdminQuizHeadline";
import { AdminQuizOwner } from "./AdminQuizOwner/AdminQuizOwner";
import type { AdminQuizReviewHeaderProps } from "./AdminQuizReviewHeader.types";
import { AdminQuizReviewMoves } from "./AdminQuizReviewMoves/AdminQuizReviewMoves";

// The head of one quiz: the way back, then a card with what the quiz is, and
// under it whose account it is and the moves its status allows. The second
// row is left out when it would be empty.
export const AdminQuizReviewHeader = ({
  survey,
  slugs,
  status,
  isPublic,
  type,
  versions,
  owner,
  canChangeOwner = false,
  onShowAddresses,
  onOpen,
}: AdminQuizReviewHeaderProps) => (
  <header className="flex flex-col gap-3">
    <Link
      to={PATHS.adminQuizzes()}
      className={`flex w-fit items-center gap-2 rounded-lg text-sm leading-5 font-bold underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden="true"
        className={`${LINK_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(arrowLeftIcon)}
      />
      <Trans>Quizy</Trans>
    </Link>
    <div className="flex flex-col rounded-[20px] bg-gi-ash">
      <AdminQuizHeadline
        survey={survey}
        slugs={slugs}
        status={status}
        isPublic={isPublic}
        type={type}
        versions={versions}
      />
      <div className="flex flex-col gap-3 border-t border-gi-primary/10 px-4 py-3 empty:hidden md:flex-row md:items-center md:justify-between md:px-5">
        {owner && (
          <AdminQuizOwner
            owner={owner}
            onChange={canChangeOwner ? () => onOpen("owner") : undefined}
          />
        )}
        <AdminQuizReviewMoves
          status={status}
          onShowAddresses={onShowAddresses}
          onOpen={onOpen}
        />
      </div>
    </div>
  </header>
);
