import { vi } from "vitest";

import type { MyQuizHandlers } from "@/types/my-quizzes";

// Every action of a quiz of the author's list as a mock, for the tests of
// the components that hand them on.
export const createMyQuizHandlers = (): MyQuizHandlers => ({
  onCopy: vi.fn(),
  onNewVersion: vi.fn(),
  onDuplicate: vi.fn(),
  onExport: vi.fn(),
  onDelete: vi.fn(),
  onSend: vi.fn(),
  onWithdraw: vi.fn(),
});
