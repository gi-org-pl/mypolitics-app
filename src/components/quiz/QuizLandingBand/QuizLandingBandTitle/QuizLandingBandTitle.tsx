import type { QuizLandingBandTitleProps } from "./QuizLandingBandTitle.types";

// The heading of the page: the quiz's name, or its logo in white with the
// name as the heading's accessible name.
export const QuizLandingBandTitle = ({
  name,
  logoUrl,
}: QuizLandingBandTitleProps) =>
  logoUrl === undefined ? (
    <h1 className="font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold wrap-break-word text-white md:text-[56px] md:leading-16">
      {name}
    </h1>
  ) : (
    <h1>
      <img
        src={logoUrl}
        alt={name ?? ""}
        className="h-10 w-auto max-w-full brightness-0 invert md:h-14"
      />
    </h1>
  );
