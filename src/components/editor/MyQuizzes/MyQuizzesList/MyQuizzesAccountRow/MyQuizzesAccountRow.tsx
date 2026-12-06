import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import personIcon from "@/assets/icons/person-glyph.svg";
import resetIcon from "@/assets/icons/reset.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesAccountRowProps } from "./MyQuizzesAccountRow.types";

const BUTTON_CLASS_NAME = `h-10 shrink-0 gap-2 border-gi-primary/20 bg-white px-4 text-sm leading-5 font-bold text-gi-primary ${FOCUS_CLASS_NAME}`;

// The account's part of the list when it has no quizzes to show: signed
// out, the way to sign in and come back here; when the account did not
// answer, that, and "Ponów". The drafts of this browser stay on the list
// either way.
export const MyQuizzesAccountRow = ({
  state,
  onRetry,
}: MyQuizzesAccountRowProps) => (
  <div className="flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-3 pr-3 pl-4">
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-5 mask-contain forced-colors:bg-[color:CanvasText] ${state === "failed" ? "text-gi-red" : "text-gi-primary"}`}
      style={getIconMaskStyle(state === "failed" ? warningIcon : personIcon)}
    />
    {state === "failed" ? (
      <>
        <p
          role="alert"
          className="min-w-0 flex-1 text-sm leading-5 font-medium text-gi-primary"
        >
          <Trans>Nie udało się wczytać quizów z konta</Trans>
        </p>
        <Button
          type="outlined"
          variant="primary"
          onClick={onRetry}
          LeftIcon={
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(resetIcon)}
            />
          }
          className={BUTTON_CLASS_NAME}
        >
          <Trans>Ponów</Trans>
        </Button>
      </>
    ) : (
      <>
        <p className="min-w-0 flex-1 text-sm leading-5 font-medium text-gi-primary">
          <Trans>Quizy z konta</Trans>
        </p>
        <Button
          asChild
          type="outlined"
          variant="primary"
          className={BUTTON_CLASS_NAME}
        >
          <Link to={PATHS.signIn(PATHS.editor)}>
            <Trans>Zaloguj się</Trans>
          </Link>
        </Button>
      </>
    )}
  </div>
);
