import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { StartAiPreview } from "@/components/editor/StartAiPreview/StartAiPreview";
import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import { EditorLandingModules } from "./EditorLandingModules/EditorLandingModules";
import { EditorLandingQuestion } from "./EditorLandingQuestion/EditorLandingQuestion";
import { EditorLandingStep } from "./EditorLandingStep/EditorLandingStep";
import type { EditorLandingStepsProps } from "./EditorLandingSteps.types";

// The question the second step opens: one whose answers feed several
// orientations, so the matching has something to show.
const SHOWN_QUESTION = 0;

// How a quiz is made, in four steps on the ash block of the home page's
// editor section, each beside the real piece of the editor it is done in,
// filled with the page's lead example: the draft an AI reply became, one
// question's matching, the result modules to pick from, and the quiz's card once
// it is published. The last step promises the quiz's own link: a published
// quiz has a page at its own address (#837). Review is its small line.
export const EditorLandingSteps = ({ quiz }: EditorLandingStepsProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-6 rounded-4xl bg-gi-ash p-4 md:gap-10 md:p-8 lg:px-12 lg:py-10"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        <Trans>Quiz w czterech krokach</Trans>
      </h2>
      <ol className="flex flex-col gap-8 md:gap-12">
        <EditorLandingStep
          number={1}
          title={t`Opisz pomysł`}
          text={t`Wklejasz nasze polecenie do ChatGPT, Claude albo Gemini i piszesz, o czym ma być quiz. AI układa pytania, wyniki i dopasowanie, a edytor robi z tego szkic.`}
        >
          <StartAiPreview draft={quiz.reply} skipped={0} />
        </EditorLandingStep>
        <EditorLandingStep
          number={2}
          title={t`Popraw, co chcesz`}
          text={t`Zmieniasz treść pytań i decydujesz, który wynik wspiera każda odpowiedź.`}
        >
          <EditorLandingQuestion draft={quiz.draft} index={SHOWN_QUESTION} />
        </EditorLandingStep>
        <EditorLandingStep
          number={3}
          title={t`Ułóż stronę wyniku`}
          text={t`Osie, ranking, kompas albo archetyp: wybierasz moduły, a wynik liczy się sam.`}
        >
          <EditorLandingModules />
        </EditorLandingStep>
        <EditorLandingStep
          number={4}
          title={t`Wyślij link`}
          text={t`Po sprawdzeniu quiz dostaje własny adres na myPolitics. Wysyłasz link, a każdy rozwiązuje quiz bez zakładania konta.`}
          note={t`Sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają. Zwykle trwa to do 3 dni.`}
        >
          <QuizCard quiz={quiz.card} layout="featured" />
        </EditorLandingStep>
      </ol>
    </section>
  );
};
