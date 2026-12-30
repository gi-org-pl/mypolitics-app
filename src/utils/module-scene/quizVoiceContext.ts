import { createContext } from "react";

// Whose words the description of a module is: the name shown above them.
// Absent outside of a result that knows its quiz.
export interface QuizVoice {
  name?: string;
}

export const QuizVoiceContext = createContext<QuizVoice | null>(null);
