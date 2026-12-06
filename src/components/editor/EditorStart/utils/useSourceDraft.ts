import { useEffect, useState } from "react";

import { readProjectFromApi } from "@/services/draft-store/utils/api-import/readProjectFromApi";
import type { ApiReadResult } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import type { QuizDraftStore } from "@/types/draft-store";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import type { SourceDraftState, StartSource } from "../EditorStart.types";

// The whole quiz behind the chosen source, read when it is chosen: the
// sample at once, a draft from the store, a public quiz from the API in
// each of its languages. A reply for a source chosen before is dropped.
export const useSourceDraft = (
  source: Pick<StartSource, "kind" | "ref"> | undefined,
  store: Pick<QuizDraftStore, "load">,
  readProject: (
    projectId: string,
  ) => Promise<ApiReadResult> = readProjectFromApi,
): SourceDraftState => {
  const [state, setState] = useState<SourceDraftState>({ status: "idle" });
  const kind = source?.kind;
  const ref = source?.ref;

  useEffect(() => {
    if (kind === undefined || ref === undefined) {
      setState({ status: "idle" });
      return;
    }

    if (kind === "sample") {
      setState({ status: "ready", draft: createReadySampleQuiz() });
      return;
    }

    let isActive = true;
    const read = kind === "draft" ? store.load(ref) : readProject(ref);

    setState({ status: "loading" });
    read.then(
      (result) => {
        if (!isActive) return;
        setState(
          result.ok
            ? { status: "ready", draft: result.draft }
            : { status: "failed" },
        );
      },
      () => {
        if (isActive) setState({ status: "failed" });
      },
    );

    return () => {
      isActive = false;
    };
  }, [kind, ref, store, readProject]);

  return state;
};
