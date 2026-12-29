import { createContext } from "react";

// Whose words the description of a module is: the name and the picture shown
// beside them. Absent outside of a result that knows its quiz.
export interface QuizVoice {
  name?: string;
  imageUrl?: string;
}

export const QuizVoiceContext = createContext<QuizVoice | null>(null);
