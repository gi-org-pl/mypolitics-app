export interface QuestionActions {
  answer: (answerId: string) => void;
  skip: () => void;
}

export interface HeldExplanation {
  isHeld: boolean; // the explanation waits for the answer, and the question for the taker to read it
  givenAnswerId?: string; // the answer given to the question on screen, not recorded yet
  give: (answerId: string) => void;
}
