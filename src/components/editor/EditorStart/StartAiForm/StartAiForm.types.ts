import type { MessageDescriptor } from "@lingui/core";

import type { AiReplyRead } from "@/types/ai-authoring";

// The reply as the author gave it: pasted, or the text of a chosen file with
// its name.
export interface StartAiReplyText {
  text: string;
  name: string; // the file the text was read from; empty for pasted text
}

export interface StartAiFormProps {
  reply: StartAiReplyText;
  read?: AiReplyRead; // none while nothing is pasted
  onReplyChange: (reply: StartAiReplyText) => void;
}

// An assistant the author can pick: its name, and where to open a new chat
// with it - none for one the editor does not know.
export interface AiAssistant {
  id: string;
  name: MessageDescriptor;
  url?: string;
}
