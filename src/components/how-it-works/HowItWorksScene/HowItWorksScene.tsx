import type { HowItWorksSceneProps } from "./HowItWorksScene.types";

// One step of the page: its name, one sentence and its control on one side,
// the picture on the other. On a phone they stand one under another.
export const HowItWorksScene = ({
  headingId,
  title,
  sentence,
  control,
  children,
}: HowItWorksSceneProps) => (
  <section
    aria-labelledby={headingId}
    className="grid w-full gap-5 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16"
  >
    <div className="flex min-w-0 flex-col gap-5 lg:gap-8">
      <div className="flex flex-col gap-2 text-gi-primary md:gap-4">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-balance md:text-[40px] md:leading-12"
        >
          {title}
        </h2>
        <p className="text-base leading-5.5 text-pretty md:text-lg md:leading-6.5">
          {sentence}
        </p>
      </div>
      {control}
    </div>
    <div className="min-w-0">{children}</div>
  </section>
);
