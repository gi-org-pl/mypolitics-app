import { createContext } from "react";

import type { QuizDraftIssue } from "@/types/quiz-draft";

// The item of "Do uzupełnienia" the editor is going to, from the moment it is
// picked until the focus is on its place. A tab that hides some places - a
// closed question card, a filtered list - shows the place of this item
// before the focus moves.
export const EditorJumpContext = createContext<QuizDraftIssue | undefined>(
  undefined,
);
