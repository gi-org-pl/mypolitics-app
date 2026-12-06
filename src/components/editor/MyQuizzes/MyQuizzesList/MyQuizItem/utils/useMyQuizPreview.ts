import { useEffect, useRef, useState } from "react";

import type { MyQuiz, MyQuizPreview } from "@/types/my-quizzes";

// The picture and counts of one quiz of the list, read when the card first
// appears and again when the quiz changes. Until the first answer - and for
// a quiz that cannot be read - there is none; a newer answer replaces the
// older one without the card going blank in between.
export const useMyQuizPreview = (
  quiz: MyQuiz,
  loadPreview: (quiz: MyQuiz) => Promise<MyQuizPreview | undefined>,
): MyQuizPreview | undefined => {
  const [preview, setPreview] = useState<MyQuizPreview | undefined>();
  const quizRef = useRef(quiz);
  const version = `${quiz.source}:${quiz.id}:${quiz.changedAt}:${quiz.status}`;

  quizRef.current = quiz;

  useEffect(() => {
    let isCurrent = true;

    loadPreview(quizRef.current).then((loaded) => {
      if (isCurrent && loaded) setPreview(loaded);
    });

    return () => {
      isCurrent = false;
    };
    // `version` says when the quiz is a new one to read; the list makes a
    // new object for every quiz whenever it is read again.
  }, [version, loadPreview]);

  return preview;
};
