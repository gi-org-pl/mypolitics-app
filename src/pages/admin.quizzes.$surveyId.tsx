import { useLingui } from "@lingui/react/macro";
import { type MetaArgs, useOutletContext, useParams } from "react-router";

import { AdminOwnerDialog } from "@/components/admin/AdminOwnerDialog/AdminOwnerDialog";
import { AdminQuizMoveDialog } from "@/components/admin/AdminQuizMoveDialog/AdminQuizMoveDialog";
import { AdminQuizReview } from "@/components/admin/AdminQuizReview/AdminQuizReview";
import { QUIZ_TYPE_STATUSES } from "@/constants/admin";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { canManageAccounts } from "@/utils/admin/access/canManageAccounts";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuizPart } from "@/utils/admin/quizzes/quiz-part/useAdminQuizPart";
import { useAdminQuizType } from "@/utils/admin/quizzes/quiz-type/useAdminQuizType";
import { useQuizVersions } from "@/utils/admin/quizzes/quiz-versions/useQuizVersions";
import { useAdminQuiz } from "@/utils/admin/quizzes/useAdminQuiz";
import { useAdminQuizActions } from "@/utils/admin/quizzes/useAdminQuizActions";
import { useAdminQuizSlugs } from "@/utils/admin/quizzes/useAdminQuizSlugs";
import { useAdminQuizTags } from "@/utils/admin/quizzes/useAdminQuizTags";
import { useHeroElsewhere } from "@/utils/admin/quizzes/useHeroElsewhere";
import { useQuizOwner } from "@/utils/admin/quizzes/useQuizOwner";
import { useSaveQuizTags } from "@/utils/admin/quizzes/useSaveQuizTags";
import { useProjectStatistics } from "@/utils/admin/statistics/project-statistics/useProjectStatistics";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches, params }: MetaArgs) =>
  getPageMeta(
    {
      head: ADMIN_HEAD,
      path: PATHS.adminQuiz(params.surveyId ?? ""),
      noIndex: true,
    },
    matches,
  );

// The review of one quiz at /admin/quizzes/:surveyId: the quiz in the
// language of the page, its moves and their dialogs, its tags - with the
// other quizzes tagged hero, since the home page shows one, and a special tag
// an admin sets makes the quiz public - its addresses, its authors, the
// other versions of it, the way to its content in the editor's view, and the
// account it belongs to when the API gives it, which an admin sets (an
// account, or none).
// A move done changes the status in place; one refused because the quiz
// changed meanwhile reads the quiz again. A reading or a save of the tags or
// the addresses the API refuses (the session ended, the role was taken away)
// goes to the guard of the panel. An admin also sets the type of a quiz that
// is not published yet: official, or of the community.
export default function AdminQuizRoute() {
  const { surveyId = "" } = useParams();

  return <QuizReviewPage key={surveyId} surveyId={surveyId} />;
}

// Mounted per quiz: a notice, an open dialog, a save that waits or an answer
// that comes late stays with the quiz it belongs to. How much the quiz is
// solved is read once its tab is open.
function QuizReviewPage({ surveyId }: { surveyId: string }) {
  const { i18n } = useLingui();
  const canAssignOwner = canManageAccounts(
    useOutletContext<AdminOutletContext | undefined>()?.account,
  );
  const [part] = useAdminQuizPart();
  const quiz = useAdminQuiz(surveyId, i18n.locale);
  const actions = useAdminQuizActions({
    surveyId,
    onChanged: quiz.applyChange,
    onOwnerChanged: quiz.applyOwner,
    onConflict: quiz.reload,
  });
  const saveTags = useSaveQuizTags(
    canAssignOwner &&
      quiz.state.kind === "ready" &&
      quiz.state.details.isPublic === false,
    quiz.applyPublic,
  );
  const tags = useAdminQuizTags(
    surveyId,
    quiz.state.kind === "ready" ? quiz.state.tags : undefined,
    saveTags,
  );
  const heroElsewhere = useHeroElsewhere(surveyId, i18n.locale);
  const slugs = useAdminQuizSlugs(
    surveyId,
    quiz.state.kind === "ready" ? quiz.state.details.slugs : undefined,
  );
  const type = useAdminQuizType({
    surveyId,
    status: quiz.state.kind === "ready" ? quiz.state.status : undefined,
    onSaved: quiz.applyType,
    onStatusChanged: quiz.applyChange,
  });
  const owner = useQuizOwner(
    quiz.state.kind === "ready"
      ? { ownerAccountId: quiz.state.ownerAccountId }
      : undefined,
  );
  const versions = useQuizVersions(
    quiz.state.kind === "ready"
      ? quiz.state.details.survey.projectId
      : undefined,
    quiz.state.kind === "ready" ? quiz.state.status : undefined,
  );
  const statistics = useProjectStatistics(
    quiz.state.kind === "ready" && part === "statistics"
      ? { projectId: quiz.state.details.survey.projectId }
      : undefined,
  );
  const { dialog } = actions;

  useAdminRefusal(
    quiz.state.kind === "failed" ? quiz.state.refusal : undefined,
  );
  useAdminRefusal(tags.failure && toAdminRefusal(tags.failure.kind));
  useAdminRefusal(slugs.failure && toAdminRefusal(slugs.failure.kind));
  useAdminRefusal(type.failure && toAdminRefusal(type.failure.kind));

  return (
    <>
      <AdminQuizReview
        state={quiz.state}
        statistics={{ state: statistics.state, onRetry: statistics.retry }}
        notice={actions.notice}
        versions={versions}
        tags={tags.tags}
        tagsFailure={tags.failure}
        heroElsewhere={heroElsewhere}
        slugs={{
          slugs: slugs.slugs,
          isSaving: slugs.isSaving,
          failure: slugs.failure,
          onChange: slugs.change,
        }}
        type={
          quiz.state.kind === "ready" && canAssignOwner
            ? {
                type: type.wanted ?? quiz.state.type,
                isLocked: !QUIZ_TYPE_STATUSES.includes(quiz.state.status),
                isSaving: type.isSaving,
                failure: type.failure,
                onChange: (next) => void type.change(next),
                onSendAgain: () => void type.sendAgain(),
              }
            : undefined
        }
        onRetry={quiz.reload}
        onOpen={actions.open}
        owner={owner}
        canChangeOwner={canAssignOwner}
        onToggleTag={tags.toggle}
      />
      {dialog && dialog !== "owner" && (
        <AdminQuizMoveDialog
          key={dialog}
          move={dialog}
          isSending={actions.isSending}
          failure={actions.failure}
          onConfirm={(reason) => actions.move(dialog, reason)}
          onCancel={actions.close}
        />
      )}
      {dialog === "owner" && canAssignOwner && (
        <AdminOwnerDialog
          hasOwner={
            quiz.state.kind === "ready" &&
            quiz.state.ownerAccountId !== undefined
          }
          isSending={actions.isSending}
          failure={actions.failure}
          onConfirm={actions.assignOwner}
          onCancel={actions.close}
        />
      )}
    </>
  );
}
