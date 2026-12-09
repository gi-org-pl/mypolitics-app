import type { StartAiStepProps } from "./StartAiStep.types";

// One step of the AI way: its number in a circle, its heading, and what is
// done in it under them. The number is decoration; the order of the steps
// says it.
export const StartAiStep = ({
  number,
  title,
  headingId,
  children,
}: StartAiStepProps) => (
  <section aria-labelledby={headingId} className="flex flex-col gap-3">
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gi-primary text-sm leading-4.5 font-bold text-white"
      >
        {number}
      </span>
      <h2
        id={headingId}
        className="text-base leading-5 font-bold text-gi-primary"
      >
        {title}
      </h2>
    </div>
    {children}
  </section>
);
