import type { QuizHowItWorksStepProps } from "./QuizHowItWorksStep.types";

// One step: its drawing (80 px on a phone, 96 px from the tablet up) beside
// its name and line on a phone, above them from the tablet up.
export const QuizHowItWorksStep = ({
  icon,
  title,
  text,
}: QuizHowItWorksStepProps) => (
  <li className="flex items-center gap-4 md:flex-col md:text-center">
    <span className="size-20 shrink-0 md:size-24">{icon}</span>
    <span className="flex min-w-0 flex-col gap-1 text-gi-primary">
      <span className="text-lg leading-6 font-bold">{title}</span>
      <span className="text-base leading-[22px]">{text}</span>
    </span>
  </li>
);
