import { useCallback, useState } from "react";

import { CopyOutcome } from "@/types/common";
import { copyText } from "@/utils/dom/copyText";

interface LinkCopy {
  outcome?: CopyOutcome; // how copying the link as it is now ended. Absent = it was not copied
  save?: () => void; // copies the link. Absent = no link
}

interface CopiedLink {
  link: string;
  outcome: CopyOutcome;
}

// Saving a comparison as a link: the link is copied to the clipboard, and
// how that ended is remembered for that link only - once the comparison
// changes, its link is a new one, not copied yet.
export const useComparisonLink = (link?: string): LinkCopy => {
  const [copied, setCopied] = useState<CopiedLink>();
  const save = useCallback(() => {
    if (!link) return;

    copyText(link).then((isCopied) =>
      setCopied({
        link,
        outcome: isCopied ? CopyOutcome.Copied : CopyOutcome.Failed,
      }),
    );
  }, [link]);

  return {
    outcome: copied && copied.link === link ? copied.outcome : undefined,
    save: link ? save : undefined,
  };
};
