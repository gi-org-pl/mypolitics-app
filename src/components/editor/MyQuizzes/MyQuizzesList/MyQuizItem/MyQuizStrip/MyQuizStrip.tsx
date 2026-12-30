import { Button } from "@gi-org-pl/athena";
import { Plural, Trans, useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizStripProps } from "./MyQuizStrip.types";

// One line under a quiz while quizzes are chosen for review: what is left to
// complete, the choice only the editor offers, or - cut to that line - what
// the reviewer wrote; and the way into the editor. The full note stays on the
// list itself, so the quizzes to choose from are not pushed away.
export const MyQuizStrip = ({
  title,
  check,
  note,
  layout,
  isCopying = false,
  isDisabled = false,
  onOpen,
}: MyQuizStripProps) => {
  const { t } = useLingui();
  const blockingCount = check?.blockingCount ?? 0;
  const isChoice = blockingCount === 0 && check?.needsChoice === true;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-gi-primary ${layout === "card" ? "px-5 py-3" : "px-4 py-2"}`}
    >
      <p className="flex min-w-0 flex-1 basis-40 items-center gap-2 text-sm leading-5 font-medium">
        <span
          aria-hidden="true"
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain text-mp-orange forced-colors:bg-[color:CanvasText]`}
          style={getIconMaskStyle(warningIcon)}
        />
        {blockingCount > 0 && (
          <span>
            <Plural
              value={blockingCount}
              one="Uzupełnij # rzecz, aby wysłać"
              few="Uzupełnij # rzeczy, aby wysłać"
              many="Uzupełnij # rzeczy, aby wysłać"
              other="Uzupełnij # rzeczy, aby wysłać"
            />
          </span>
        )}
        {isChoice && (
          <span>
            <Trans>Wybierz: nowy quiz czy nowa wersja</Trans>
          </span>
        )}
        {blockingCount === 0 && !isChoice && (
          <span className="min-w-0 truncate">{note}</span>
        )}
      </p>
      <Button
        type="primary"
        variant="primary"
        aria-label={
          isChoice ? `${t`Otwórz w edytorze`}: ${title}` : t`Popraw: ${title}`
        }
        isLoading={isCopying}
        disabled={isDisabled}
        onClick={onOpen}
        LeftIcon={
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
            style={getIconMaskStyle(pencilIcon)}
          />
        }
        className={`h-10 gap-2 px-4 text-sm leading-5 font-bold ${FOCUS_CLASS_NAME}`}
      >
        {isChoice ? <Trans>Otwórz w edytorze</Trans> : <Trans>Popraw</Trans>}
      </Button>
    </div>
  );
};
