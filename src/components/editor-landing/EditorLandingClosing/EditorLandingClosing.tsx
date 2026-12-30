import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { PATHS } from "@/constants/paths";

import type { EditorLandingClosingProps } from "./EditorLandingClosing.types";

// The end of an editor landing page, in the style of a quiz's closing band
// and in the page's column: the lead example's picture in dark mode, one
// line and the white start of a new quiz.
export const EditorLandingClosing = ({
  line,
  slug,
  colors,
  onStart,
}: EditorLandingClosingProps) => {
  const textRef = useRef<HTMLParagraphElement>(null);

  return (
    <section className="relative isolate w-full overflow-hidden rounded-4xl bg-mp-dark-teal px-5 py-16 md:px-12 md:py-24">
      <QuizBackground
        slug={slug}
        colors={colors}
        mode="dark"
        textRef={textRef}
      />
      <div className="relative flex flex-col items-center gap-8 text-center">
        <p
          ref={textRef}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-white md:text-[44px] md:leading-14"
        >
          {line}
        </p>
        <StartButton
          shape="pill"
          tone="white"
          label={<Trans>Stwórz quiz</Trans>}
          to={PATHS.editorNew}
          onClick={onStart}
          isCreate
          className="h-14 px-6 text-lg"
        />
      </div>
    </section>
  );
};
