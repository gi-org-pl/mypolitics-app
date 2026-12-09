import { Button } from "@gi-org-pl/athena";
import { plural } from "@lingui/core/macro";
import { Trans, useLingui } from "@lingui/react/macro";

import copyIcon from "@/assets/icons/copy.svg";
import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useCopyText } from "@/utils/dom/useCopyText";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  FIX_COPY_STATUS,
  FIX_COPY_STATUS_CLASS_NAME,
  VISIBLE_PROBLEMS,
} from "./StartAiProblems.constants";
import type { StartAiProblemsProps } from "./StartAiProblems.types";
import { describeAiProblem } from "./utils/describeAiProblem";
import { toAiFixRequest } from "./utils/toAiFixRequest";

// Why the reply cannot become a draft: each problem with its place, the first
// few in the open and how many more, and the action that copies all of them
// as a message for the assistant to fix. Said as an alert, so it is heard as
// soon as the reply is pasted.
export const StartAiProblems = ({ id, problems }: StartAiProblemsProps) => {
  const { i18n, t } = useLingui();
  const { outcome, copy } = useCopyText(toAiFixRequest(problems, i18n));
  const more = problems.length - VISIBLE_PROBLEMS;

  return (
    <div className="flex flex-col items-start gap-2">
      <div id={id} role="alert" className="flex flex-col gap-1">
        <ul className="flex flex-col gap-1">
          {problems.slice(0, VISIBLE_PROBLEMS).map((problem, index) => (
            <li
              key={index}
              className="text-sm leading-5 wrap-break-word text-gi-red"
            >
              {describeAiProblem(problem, i18n)}
            </li>
          ))}
        </ul>
        {more > 0 && (
          <p className="text-sm leading-5 text-gi-red">
            {t({
              message: plural(more, {
                one: "i # błąd więcej",
                few: "i # błędy więcej",
                many: "i # błędów więcej",
                other: "i # błędu więcej",
              }),
            })}
          </p>
        )}
      </div>
      <Button
        type="ghost"
        variant="primary"
        onClick={copy}
        LeftIcon={
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(copyIcon)}
          />
        }
        className={QUIET_BUTTON_CLASS_NAME}
      >
        <Trans>Kopiuj błędy dla AI</Trans>
      </Button>
      <p
        role="status"
        className={outcome ? FIX_COPY_STATUS_CLASS_NAME[outcome] : "sr-only"}
      >
        {outcome && i18n._(FIX_COPY_STATUS[outcome])}
      </p>
    </div>
  );
};
