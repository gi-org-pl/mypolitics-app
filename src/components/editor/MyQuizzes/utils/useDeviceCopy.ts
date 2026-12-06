import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";

// Copies a quiz of the account into this browser and opens the copy in the
// editor. One copy at a time; while it is on its way the quiz says so, and a
// copy that fails leaves the author on the list with a message.
export const useDeviceCopy = (
  copyToDevice: (quizId: string) => Promise<string | undefined>,
) => {
  const navigate = useNavigate();
  const [copyingId, setCopyingId] = useState<string>();
  const [hasFailed, setHasFailed] = useState(false);

  const copy = useCallback(
    async (quizId: string) => {
      if (copyingId !== undefined) return;

      setCopyingId(quizId);
      setHasFailed(false);
      const draftId = await copyToDevice(quizId).catch(() => undefined);

      setCopyingId(undefined);
      if (draftId === undefined) {
        setHasFailed(true);
        return;
      }

      navigate(PATHS.editorDraft(draftId));
    },
    [copyingId, copyToDevice, navigate],
  );

  return { copyingId, hasFailed, copy };
};
