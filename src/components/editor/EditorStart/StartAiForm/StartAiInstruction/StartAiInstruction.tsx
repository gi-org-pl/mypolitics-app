import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import copyIcon from "@/assets/icons/copy.svg";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useCopyText } from "@/utils/dom/useCopyText";
import { getAiInstruction } from "@/utils/quiz-draft/ai/getAiInstruction";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { StartAiAssistantLink } from "./StartAiAssistantLink/StartAiAssistantLink";
import {
  INSTRUCTION_COPY_STATUS,
  INSTRUCTION_COPY_STATUS_CLASS_NAME,
} from "./StartAiInstruction.constants";
import type { StartAiInstructionProps } from "./StartAiInstruction.types";
import { StartAiSkillButton } from "./StartAiSkillButton/StartAiSkillButton";

// The instruction for the assistant: copied with one press, the chosen
// assistant opened beside it, and the same text as a skill file. How the copy
// ended is said under them.
export const StartAiInstruction = ({ assistant }: StartAiInstructionProps) => {
  const { i18n } = useLingui();
  const instruction = getAiInstruction();
  const { outcome, copy } = useCopyText(instruction);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="outlined"
          variant="primary"
          onClick={copy}
          LeftIcon={
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
              style={getIconMaskStyle(copyIcon)}
            />
          }
          className={TALL_OUTLINED_BUTTON_CLASS_NAME}
        >
          <Trans>Kopiuj polecenie</Trans>
        </Button>
        {assistant.url && (
          <StartAiAssistantLink
            name={i18n._(assistant.name)}
            url={assistant.url}
          />
        )}
        <StartAiSkillButton instruction={instruction} />
      </div>
      <p
        role="status"
        className={
          outcome ? INSTRUCTION_COPY_STATUS_CLASS_NAME[outcome] : "sr-only"
        }
      >
        {outcome && i18n._(INSTRUCTION_COPY_STATUS[outcome])}
      </p>
    </div>
  );
};
