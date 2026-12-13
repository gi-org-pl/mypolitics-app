import { useContext, useEffect, useState } from "react";

import { PATHS } from "@/constants/paths";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraftStatus } from "@/types/quiz-draft";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";

// The quiz's page in the moderation panel while an admin session's send
// waits for review: the API gives a quiz sent from an admin session no
// owner, so no account's list of quizzes has it and the panel is where it
// is found. Read from the store's link once the draft waits. Nothing for
// any other session, for a store that does not talk to the API, or outside
// the session's provider (a component shown on its own).
export const useModerationPath = (
  store: Pick<QuizDraftStore, "readPublication">,
  draftId: string,
  status: QuizDraftStatus,
): string | undefined => {
  const session = useContext(AuthSessionContext)?.session;
  const isAdmin =
    session?.status === "signed-in" && hasAdminSession(session.account);
  const isWaiting = isAdmin && status === "in_review";
  const [surveyId, setSurveyId] = useState<string>();

  useEffect(() => {
    if (!isWaiting || !store.readPublication) return;

    let isCurrent = true;

    store.readPublication(draftId).then(
      (publication) => {
        if (isCurrent) setSurveyId(publication?.surveyId);
      },
      () => undefined,
    );

    return () => {
      isCurrent = false;
    };
  }, [isWaiting, store, draftId]);

  return isWaiting && surveyId ? PATHS.adminQuiz(surveyId) : undefined;
};
