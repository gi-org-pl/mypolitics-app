import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import downloadIcon from "@/assets/icons/download.svg";
import { AI_SKILL_FILE_NAME } from "@/constants/ai-authoring";
import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { downloadTextFile } from "@/utils/file/downloadTextFile";
import { toAiSkill } from "@/utils/quiz-draft/ai/toAiSkill";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { StartAiSkillButtonProps } from "./StartAiSkillButton.types";

// The instruction as a skill file (`SKILL.md`), for assistants that keep
// skills or custom instructions, and for when the clipboard refuses: a quiet
// button beside the main actions.
export const StartAiSkillButton = ({
  instruction,
}: StartAiSkillButtonProps) => (
  <Button
    type="ghost"
    variant="primary"
    onClick={() => {
      downloadTextFile(
        AI_SKILL_FILE_NAME,
        toAiSkill(instruction),
        "text/markdown",
      );
      sendFileDownloaded("ai-skill");
    }}
    LeftIcon={
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(downloadIcon)}
      />
    }
    className={QUIET_BUTTON_CLASS_NAME}
  >
    <Trans>Pobierz jako skill</Trans>
  </Button>
);
