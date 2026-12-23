import { useCallback, useEffect, useState } from "react";

import { COPIED_OUTCOME_MS } from "@/constants/common";
import { CopyOutcome } from "@/types/common";

import { copyText } from "./copyText";

interface TextCopy {
  outcome?: CopyOutcome; // how the last copy ended. Absent = nothing was copied yet, or a copy that worked was told long enough
  copy: () => void;
}

// Copies a text to the clipboard on demand, and remembers how the last copy
// ended, so that the control can say it. A copy that worked is told for
// COPIED_OUTCOME_MS, then the control is as before and can copy again. A copy
// never fails loudly: where the Clipboard API is not there, or refuses, the
// outcome is "failed", it stays told, and the text has to be copied by hand.
export const useCopyText = (text: string): TextCopy => {
  const [outcome, setOutcome] = useState<CopyOutcome>();
  const copy = useCallback(() => {
    copyText(text).then((isCopied) =>
      setOutcome(isCopied ? CopyOutcome.Copied : CopyOutcome.Failed),
    );
  }, [text]);

  useEffect(() => {
    if (outcome !== CopyOutcome.Copied) return;

    const timer = setTimeout(() => setOutcome(undefined), COPIED_OUTCOME_MS);

    return () => clearTimeout(timer);
  }, [outcome]);

  return { outcome, copy };
};
