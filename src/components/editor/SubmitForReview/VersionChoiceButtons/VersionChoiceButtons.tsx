import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";
import { useId } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { VersionChoiceButtonsProps } from "./VersionChoiceButtons.types";

// The two ways out of a draft read from a published quiz the session can
// replace, in place of the send: the outlined save-as-new action sends it as
// a quiz of its own; the primary publish-version action replaces the
// published quiz. While something blocks sending both wait, and the line
// under them says why - as under the send.
export const VersionChoiceButtons = ({
  blockingCount,
  onSaveAsNew,
  onPublishVersion,
}: VersionChoiceButtonsProps) => {
  const reasonId = useId();
  const isBlocked = blockingCount > 0;
  const describedBy = isBlocked ? reasonId : undefined;

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <Button
          type="outlined"
          variant="primary"
          disabled={isBlocked}
          aria-describedby={describedBy}
          onClick={onSaveAsNew}
          className={`h-12 w-full border-gi-dark-ash bg-white px-5 text-base leading-4.75 font-bold text-gi-primary disabled:opacity-40 md:h-10 md:w-auto md:px-4 ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Zapisz jako nowy quiz</Trans>
        </Button>
        <Button
          type="primary"
          variant="primary"
          disabled={isBlocked}
          aria-describedby={describedBy}
          onClick={onPublishVersion}
          className={`h-12 w-full px-5 text-base leading-4.75 font-bold disabled:bg-gi-gray disabled:text-white disabled:opacity-100 md:h-10 md:w-auto md:px-4 ${FOCUS_CLASS_NAME}`}
        >
          <Trans>Opublikuj nową wersję</Trans>
        </Button>
      </div>
      {isBlocked && (
        <p
          id={reasonId}
          className="text-center text-xs leading-3.5 text-gi-primary/60 md:absolute md:top-full md:right-0 md:mt-1 md:text-right md:whitespace-nowrap"
        >
          <Plural
            value={blockingCount}
            one="Uzupełnij # rzecz, aby wysłać"
            few="Uzupełnij # rzeczy, aby wysłać"
            many="Uzupełnij # rzeczy, aby wysłać"
            other="Uzupełnij # rzeczy, aby wysłać"
          />
        </p>
      )}
    </>
  );
};
