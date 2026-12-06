import { useLingui } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { getOwnerQuizzesHttp } from "@/services/owner-quizzes/client/getOwnerQuizzesHttp";
import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";

// How many quizzes the signed-in person owns, in every status, or nothing
// while it is asked, when the API cannot tell, and when it is not to be
// asked (no session): a count then shows no number rather than a wrong one.
export const useOwnedQuizCount = (isAsked: boolean): number | undefined => {
  const { i18n } = useLingui();
  const [count, setCount] = useState<number>();

  useEffect(() => {
    if (!isAsked) return;

    let isCurrent = true;

    listOwnedQuizzes(getOwnerQuizzesHttp(), i18n.locale).then(
      (quizzes) => {
        if (isCurrent) setCount(quizzes?.length);
      },
      () => undefined,
    );

    return () => {
      isCurrent = false;
    };
  }, [isAsked, i18n.locale]);

  return count;
};
