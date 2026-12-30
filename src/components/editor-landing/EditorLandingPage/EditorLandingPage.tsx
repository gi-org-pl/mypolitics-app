import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { EduGuideTeaser } from "@/components/edu/EduGuideTeaser/EduGuideTeaser";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { HomePress } from "@/components/home/HomePress/HomePress";
import { QuizExampleResults } from "@/components/quiz/QuizExampleResults/QuizExampleResults";
import {
  EDU_DOWNLOADS,
  EDU_GUIDE_FILE_ID,
  EDU_SCENARIOS,
} from "@/constants/edu";
import { EDU_GUIDE_LINK_PATH } from "@/constants/edu-guide";
import { HOME_PRESS } from "@/constants/home";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { useStartQuiz } from "@/utils/editor-landing/useStartQuiz";
import { getListedDownloads } from "@/utils/edu/getListedDownloads";

import { EditorLandingAudiences } from "../EditorLandingAudiences/EditorLandingAudiences";
import { EditorLandingClosing } from "../EditorLandingClosing/EditorLandingClosing";
import { EditorLandingExamples } from "../EditorLandingExamples/EditorLandingExamples";
import { EditorLandingFaq } from "../EditorLandingFaq/EditorLandingFaq";
import { EditorLandingHero } from "../EditorLandingHero/EditorLandingHero";
import { EditorLandingReport } from "../EditorLandingReport/EditorLandingReport";
import { EditorLandingWays } from "../EditorLandingWays/EditorLandingWays";
import type { EditorLandingPageProps } from "./EditorLandingPage.types";

const GUIDE_URL = getListedDownloads(EDU_DOWNLOADS).find(
  (file) => file.id === EDU_GUIDE_FILE_ID,
)?.url;

// A landing page of the editor in the frame of the home page, one structure
// for every kind of author: the band with the effect and the start, the
// example quizzes made for that author, the example results of the first
// one, the two ways to make it, tried out on the real editor's pieces, the
// report the foundation prepares on request, the author's questions and the
// closing band. The general page adds who it is
// for and, after the questions, the press; the pages of teachers and
// councils add the educational guide, and those of organisations and
// councils the contact block.
export const EditorLandingPage = ({ persona }: EditorLandingPageProps) => {
  const { i18n } = useLingui();
  const startQuiz = useStartQuiz();
  const { quizzes, lead, examples } = useMemo(
    () => getLandingQuizzes(persona.quizzes),
    [persona.quizzes],
  );
  const cards = quizzes.map(({ card }) => card);
  const colors = useMemo(
    () => lead.survey.orientations.map(({ color }) => color),
    [lead.survey.orientations],
  );
  const reported =
    quizzes.find(({ spec }) => spec.slug === persona.reportQuiz) ?? lead;
  const isGeneral = persona.id === "general";

  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <EditorLandingHero
        title={i18n._(persona.title)}
        lead={i18n._(persona.lead)}
        text={i18n._(persona.text)}
        quizzes={cards}
        slug={persona.path}
        onStart={startQuiz}
      />
      {isGeneral && <EditorLandingAudiences />}
      <EditorLandingExamples
        heading={i18n._(persona.examplesHeading)}
        quizzes={cards}
      />
      {examples.length > 0 && (
        <div className="w-full overflow-hidden rounded-4xl">
          <QuizExampleResults
            examples={examples}
            slug={lead.spec.slug}
            colors={colors}
            heading={i18n._(persona.resultHeading)}
          />
        </div>
      )}
      <EditorLandingWays key={lead.spec.slug} quiz={lead} onStart={startQuiz} />
      <EditorLandingReport quiz={reported} text={i18n._(persona.report)} />
      {persona.hasGuide && (
        <EduGuideTeaser
          scenarios={EDU_SCENARIOS.slice(0, 3)}
          guidePath={EDU_GUIDE_LINK_PATH}
          guideUrl={GUIDE_URL}
        />
      )}
      <EditorLandingFaq items={persona.faq} />
      {isGeneral && <HomePress entries={HOME_PRESS} />}
      <EditorLandingClosing
        line={i18n._(persona.closing)}
        slug={lead.spec.slug}
        colors={colors}
        onStart={startQuiz}
      />
      {persona.contactHeading && (
        <HomeContact heading={i18n._(persona.contactHeading)} />
      )}
    </div>
  );
};
