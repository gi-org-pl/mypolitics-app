import { useCallback, useEffect, useState } from "react";

import { CopyOutcome } from "@/types/common";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { copyText } from "@/utils/dom/copyText";

import { LINK_COPIED_MS } from "../../ResultsComparison.constants";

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
// changes, its link is a new one, not copied yet. A copy that worked is
// told for LINK_COPIED_MS, and the link can then be saved again as before;
// a copy that failed stays told, with the link to copy by hand. With PostHog
// allowed, a copy that worked is reported, never the link.
export const useComparisonLink = (link?: string): LinkCopy => {
  const [copied, setCopied] = useState<CopiedLink>();

  useEffect(() => {
    if (copied?.outcome !== CopyOutcome.Copied) return;

    const timer = setTimeout(() => setCopied(undefined), LINK_COPIED_MS);

    return () => clearTimeout(timer);
  }, [copied]);

  const save = useCallback(() => {
    if (!link) return;

    copyText(link).then((isCopied) => {
      setCopied({
        link,
        outcome: isCopied ? CopyOutcome.Copied : CopyOutcome.Failed,
      });

      if (isCopied) sendPosthogEvent("result_shared", { channel: "link" });
    });
  }, [link]);

  return {
    outcome: copied && copied.link === link ? copied.outcome : undefined,
    save: link ? save : undefined,
  };
};
