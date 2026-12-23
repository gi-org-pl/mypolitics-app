import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { importSurveyFromApi } from "@/services/draft-store/utils/api-import/importSurveyFromApi";
import type { QuizDraftStore } from "@/types/draft-store";

type OpeningStore = Pick<QuizDraftStore, "load" | "create">;

const getAppStore = (): OpeningStore => getDraftStore().store;

// The draft of the quiz in this browser: the one there is already, or the
// quiz read from the API into a new one, which keeps the quiz's id - so the
// draft knows where it came from. Nothing when neither works.
const toDraftId = async (
  surveyId: string,
  store: OpeningStore,
): Promise<string | undefined> => {
  const existing = await store.load(surveyId).catch(() => undefined);

  if (existing?.ok) return existing.draft.id;

  const imported = await importSurveyFromApi(surveyId, store).catch(
    () => undefined,
  );

  if (imported?.ok) return imported.draft.id;

  // Stored meanwhile, by another tab.
  return imported?.error === "conflict" ? surveyId : undefined;
};

// Opening a quiz of the panel in the editor: its draft in this browser, then
// the editor on it. `isFailed` when the quiz could not be read or stored;
// the panel says so and the button can be pressed again. An admin who left
// the quiz meanwhile stays where they went.
export const useOpenInEditor = (
  surveyId: string,
  getStore: () => OpeningStore = getAppStore,
) => {
  const navigate = useNavigate();
  const isOnQuiz = useRef(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  useEffect(() => {
    isOnQuiz.current = true;

    return () => {
      isOnQuiz.current = false;
    };
  }, []);

  const open = useCallback(async () => {
    setIsOpening(true);
    setIsFailed(false);

    const draftId = await toDraftId(surveyId, getStore());

    if (!isOnQuiz.current) return;

    setIsOpening(false);

    if (draftId === undefined) {
      setIsFailed(true);
      return;
    }

    navigate(PATHS.editorDraft(draftId));
  }, [getStore, navigate, surveyId]);

  return { open, isOpening, isFailed };
};
