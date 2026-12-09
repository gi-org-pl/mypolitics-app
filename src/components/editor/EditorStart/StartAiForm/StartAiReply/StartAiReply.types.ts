import type { StartAiReplyText } from "../StartAiForm.types";

export interface StartAiReplyProps {
  reply: StartAiReplyText;
  labelledBy: string; // the id of the step's heading, which names the box
  problemsId?: string; // the id of the problems said under it, when the reply cannot be read
  onChange: (reply: StartAiReplyText) => void;
}
