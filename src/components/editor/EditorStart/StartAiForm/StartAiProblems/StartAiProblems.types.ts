import type { AiReplyProblem } from "@/types/ai-authoring";

export interface StartAiProblemsProps {
  id: string; // what the reply box points at as its description
  problems: readonly AiReplyProblem[];
}
