import { msg } from "@lingui/core/macro";

import type { AiAssistant } from "./StartAiForm.types";

// The assistants the AI way offers, the most used first; the last is any
// other one, which the editor cannot open. The instruction is the same for
// all of them.
export const AI_ASSISTANTS: readonly AiAssistant[] = [
  { id: "chatgpt", name: msg`ChatGPT`, url: "https://chatgpt.com/" },
  { id: "claude", name: msg`Claude`, url: "https://claude.ai/new" },
  { id: "gemini", name: msg`Gemini`, url: "https://gemini.google.com/app" },
  { id: "other", name: msg`Inny` },
];

export const DEFAULT_AI_ASSISTANT = AI_ASSISTANTS[0].id;
