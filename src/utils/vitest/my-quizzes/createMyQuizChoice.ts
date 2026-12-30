import { vi } from "vitest";

import type { MyQuizChoice } from "@/types/my-quizzes";

// A quiz that can be chosen for a batch of sends, not chosen yet.
export const createMyQuizChoice = (
  choice: Partial<MyQuizChoice> = {},
): MyQuizChoice => ({
  canChoose: true,
  isChosen: false,
  isSending: false,
  isLocked: false,
  onToggle: vi.fn(),
  ...choice,
});
