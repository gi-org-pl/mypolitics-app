import { Trans, useLingui } from "@lingui/react/macro";
import { useRef } from "react";
import { Link } from "react-router";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";

import { AdminLoadError } from "../AdminLoadError/AdminLoadError";
import { AdminQuizNotice } from "./AdminQuizNotice/AdminQuizNotice";
import { AdminQuizOutline } from "./AdminQuizOutline/AdminQuizOutline";
import type { AdminQuizReviewProps } from "./AdminQuizReview.types";
import { AdminQuizReviewHeader } from "./AdminQuizReviewHeader/AdminQuizReviewHeader";
import { AdminQuizSlugs } from "./AdminQuizSlugs/AdminQuizSlugs";
import { AdminQuizTags } from "./AdminQuizTags/AdminQuizTags";
import { AdminQuizType } from "./AdminQuizType/AdminQuizType";

// The review of one quiz (/admin/quizzes/:id): its header with the moves
// its status allows, what the last step did, for an admin its type, its topics and special tags,
// set with a press,
// its addresses, and the quiz as a taker would meet it, read-only. Grey blocks while it is read, a retry when it could
// not be, a way back when there is no such quiz.
export const AdminQuizReview = ({
  state,
  notice,
  canAssignOwner,
  tags,
  tagsFailure,
  heroElsewhere,
  slugs,
  type,
  onRetry,
  onOpen,
  onOpenInEditor,
  isOpeningInEditor,
  owner,
  onToggleTag,
}: AdminQuizReviewProps) => {
  const { t } = useLingui();
  const addressesRef = useRef<HTMLDivElement>(null);

  if (state.kind === "loading")
    return (
      <div
        aria-busy
        aria-label={t`Wczytujemy quiz`}
        className="flex flex-col gap-4"
      >
        <div className="h-24 animate-pulse rounded-2xl bg-gi-ash motion-reduce:animate-none" />
        <div className="h-64 animate-pulse rounded-2xl bg-gi-ash motion-reduce:animate-none" />
      </div>
    );

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  if (state.kind === "not-found")
    return (
      <div className={NOTICE_CARD_CLASS_NAME}>
        <h2 className="text-lg leading-[21px] font-bold">
          <Trans>Nie ma takiego quizu</Trans>
        </h2>
        <Link
          to={PATHS.adminQuizzes()}
          className="font-bold underline underline-offset-2"
        >
          <Trans>Wróć do listy quizów</Trans>
        </Link>
      </div>
    );

  const hasAddress = slugs.slugs.length > 0 || state.takesOverAddress === true;

  return (
    <article className="flex w-full flex-col gap-6 text-gi-primary">
      <AdminQuizReviewHeader
        title={state.details.survey.name}
        status={state.status}
        isPublic={state.details.isPublic}
        canAssignOwner={canAssignOwner}
        onShowAddresses={
          hasAddress
            ? undefined
            : () => addressesRef.current?.querySelector("input")?.focus()
        }
        onOpen={onOpen}
        onOpenInEditor={onOpenInEditor}
        isOpeningInEditor={isOpeningInEditor}
        owner={owner}
      />
      {notice && <AdminQuizNotice notice={notice} />}
      {type && <AdminQuizType {...type} />}
      <AdminQuizTags
        tags={tags}
        failure={tagsFailure}
        heroElsewhere={heroElsewhere}
        onToggle={onToggleTag}
      />
      <div ref={addressesRef}>
        <AdminQuizSlugs {...slugs} title={state.details.survey.name} />
      </div>
      <AdminQuizOutline
        survey={state.details.survey}
        description={state.details.description}
      />
    </article>
  );
};
