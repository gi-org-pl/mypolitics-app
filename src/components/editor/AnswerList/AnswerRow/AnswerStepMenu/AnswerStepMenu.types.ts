export interface AnswerStepMenuProps {
  step: string | null; // a step of ANSWER_STEPS, or null: a custom answer
  onChange: (step: string | null) => void;
}
