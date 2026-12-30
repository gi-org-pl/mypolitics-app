import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { AdminLoadError } from "../AdminLoadError/AdminLoadError";
import { AdminQuizMissing } from "../AdminQuizMissing/AdminQuizMissing";
import { AdminQuizNotice } from "./AdminQuizNotice/AdminQuizNotice";
import type { AdminQuizReviewProps } from "./AdminQuizReview.types";
import { AdminQuizReviewHeader } from "./AdminQuizReviewHeader/AdminQuizReviewHeader";
import { AdminQuizReviewNote } from "./AdminQuizReviewNote/AdminQuizReviewNote";
import { AdminQuizSettings } from "./AdminQuizSettings/AdminQuizSettings";

// One quiz of the panel (/admin/quizzes/:id): its head with the moves its
// status allows, what the last step did, what was written with it, and what a
// moderator sets. What the quiz is made of stays in the editor's view, one
// link away. Grey blocks while it is read, a retry when it could not be, a
// way back when there is no such quiz.
export const AdminQuizReview = ({
  state,
  notice,
  tags,
  tagsFailure,
  heroElsewhere,
  slugs,
  type,
  versions,
  owner,
  canChangeOwner,
  onRetry,
  onOpen,
  onToggleTag,
}: AdminQuizReviewProps) => {
  const { t } = useLingui();
  const addressesRef = useRef<HTMLDivElement>(null);

  if (state.kind === "loading")
    return (
      <div
        aria-busy
        aria-label={t`Wczytujemy quiz`}
        className="flex flex-col gap-6 pt-8"
      >
        <div className="h-44 animate-pulse rounded-[20px] bg-gi-ash motion-reduce:animate-none" />
        <div className="h-64 animate-pulse rounded-[20px] bg-gi-ash motion-reduce:animate-none" />
      </div>
    );

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  if (state.kind === "not-found") return <AdminQuizMissing />;

  const { survey, isPublic } = state.details;
  const hasAddress = slugs.slugs.length > 0 || state.takesOverAddress === true;
  const showAddresses = () =>
    addressesRef.current?.querySelector("input")?.focus();

  return (
    <article className="flex w-full flex-col gap-6 text-gi-primary">
      <AdminQuizReviewHeader
        survey={survey}
        slugs={slugs.slugs}
        status={state.status}
        isPublic={isPublic !== false}
        type={state.type}
        versions={versions}
        owner={owner}
        canChangeOwner={canChangeOwner}
        onShowAddresses={hasAddress ? undefined : showAddresses}
        onOpen={onOpen}
      />
      {notice && <AdminQuizNotice notice={notice} />}
      <AdminQuizReviewNote status={state.status} note={state.reviewNote} />
      <AdminQuizSettings
        slugs={{ ...slugs, title: survey.name }}
        addressesRef={addressesRef}
        type={type}
        authors={survey.authors ?? []}
        tags={{
          tags,
          failure: tagsFailure,
          heroElsewhere,
          onToggle: onToggleTag,
        }}
      />
    </article>
  );
};
