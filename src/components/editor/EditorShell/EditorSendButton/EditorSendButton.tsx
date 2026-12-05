import { Button } from "@gi-org-pl/athena";
import { Plural, Trans } from "@lingui/react/macro";
import { useId } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { EditorSendButtonProps } from "./EditorSendButton.types";

// "Wyślij do sprawdzenia": the last of the header's actions on a computer, a
// bar at the bottom of the screen on a phone. While something blocks sending
// it is disabled, and "Uzupełnij n rzeczy, aby wysłać" says why - under it on
// a phone, under the header's actions on a computer.
export const EditorSendButton = ({
  blockingCount,
  onSend,
}: EditorSendButtonProps) => {
  const reasonId = useId();
  const isBlocked = blockingCount > 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex flex-col gap-1 border-t border-gi-ash bg-white px-4 py-3 md:relative md:inset-auto md:z-auto md:border-0 md:bg-transparent md:p-0">
      <Button
        type="primary"
        variant="primary"
        disabled={isBlocked}
        aria-describedby={isBlocked ? reasonId : undefined}
        onClick={onSend}
        className={`h-12 w-full px-5 text-base leading-4.75 font-bold disabled:bg-gi-gray disabled:text-white disabled:opacity-100 md:h-10 md:w-auto md:px-4 ${FOCUS_CLASS_NAME}`}
      >
        <Trans>Wyślij do sprawdzenia</Trans>
      </Button>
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
    </div>
  );
};
