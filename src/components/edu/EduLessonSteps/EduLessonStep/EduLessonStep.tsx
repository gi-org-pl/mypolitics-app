import { useLingui } from "@lingui/react";

import type { EduLessonStepProps } from "./EduLessonStep.types";

// One step of the lesson: its number in a round light badge, then its name
// and what happens in it.
export const EduLessonStep = ({ step, number }: EduLessonStepProps) => {
  const { i18n } = useLingui();

  return (
    <li className="flex gap-4">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-light-gray font-(family-name:--font-family-poppins) text-lg font-bold text-mp-blue"
      >
        {number}
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-lg leading-6 font-bold">
          {i18n._(step.title)}
        </span>
        <span className="text-base leading-5.5 text-gi-dark-gray">
          {i18n._(step.text)}
        </span>
      </span>
    </li>
  );
};
