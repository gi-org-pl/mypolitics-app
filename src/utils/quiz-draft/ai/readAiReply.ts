import type { AiReplyRead } from "@/types/ai-authoring";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

import { extractReplyJson } from "./extractReplyJson";
import { readAiDocument } from "./readAiDocument";

// A reply of an AI assistant - pasted, or the text of a chosen file - as a
// new quiz draft, or the problems that keep it from being one. Nothing in
// the reply is followed: its texts are data of the draft.
export const readAiReply = (
  text: string,
  createId: () => string = createDraftId,
): AiReplyRead => {
  const extracted = extractReplyJson(text);

  if (!extracted.ok) {
    return { ok: false, problems: [{ code: extracted.code }] };
  }

  let input: unknown;

  try {
    input = JSON.parse(extracted.json);
  } catch {
    return { ok: false, problems: [{ code: "not-json" }] };
  }

  return readAiDocument(input, createId);
};
