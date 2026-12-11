import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { StartAiPreview } from "../../StartAiPreview/StartAiPreview";
import { AI_ASSISTANTS, DEFAULT_AI_ASSISTANT } from "./StartAiForm.constants";
import type { StartAiFormProps } from "./StartAiForm.types";
import { StartAiInstruction } from "./StartAiInstruction/StartAiInstruction";
import { StartAiProblems } from "./StartAiProblems/StartAiProblems";
import { StartAiReply } from "./StartAiReply/StartAiReply";
import { StartAiStep } from "./StartAiStep/StartAiStep";

// A quiz designed in a chat with an AI assistant, in three steps in the
// order they are done: the assistant the author uses, the instruction to
// give it, and its reply pasted back. Under the reply, why it cannot be
// read, or what the new draft will hold. The assistant only decides which
// chat the link opens; the instruction is the same for every one.
export const StartAiForm = ({
  reply,
  read,
  onReplyChange,
}: StartAiFormProps) => {
  const { i18n, t } = useLingui();
  const [assistantId, setAssistantId] = useState(DEFAULT_AI_ASSISTANT);
  const assistant =
    AI_ASSISTANTS.find(({ id }) => id === assistantId) ?? AI_ASSISTANTS[0];
  const assistantHeading = useId();
  const instructionHeading = useId();
  const replyHeading = useId();
  const problemsId = useId();
  const problems = read && !read.ok ? read.problems : undefined;

  return (
    <>
      <StartAiStep
        number={1}
        title={t`Wybierz asystenta AI`}
        headingId={assistantHeading}
      >
        <SegmentedChoice
          labelledBy={assistantHeading}
          options={AI_ASSISTANTS.map(({ id, name }) => ({
            id,
            label: i18n._(name),
          }))}
          value={assistant.id}
          onChange={setAssistantId}
          look="raised"
        />
      </StartAiStep>
      <StartAiStep
        number={2}
        title={t`Skopiuj polecenie i wklej je w czacie`}
        headingId={instructionHeading}
      >
        <StartAiInstruction assistant={assistant} />
      </StartAiStep>
      <StartAiStep
        number={3}
        title={t`Wklej odpowiedź AI`}
        headingId={replyHeading}
      >
        <StartAiReply
          reply={reply}
          labelledBy={replyHeading}
          problemsId={problems && problemsId}
          onChange={onReplyChange}
        />
        {problems && <StartAiProblems id={problemsId} problems={problems} />}
        {read?.ok && (
          <StartAiPreview draft={read.draft} skipped={read.skipped} />
        )}
      </StartAiStep>
    </>
  );
};
