import { useLingui } from "@lingui/react/macro";

import { getHolidayResult } from "@/utils/how-it-works/getHolidayResult";
import { toHolidayQuiz } from "@/utils/how-it-works/toHolidayQuiz";
import { useHolidayAnswers } from "@/utils/how-it-works/useHolidayAnswers";

import { AnswerScene } from "../AnswerScene/AnswerScene";
import { AxisScene } from "../AxisScene/AxisScene";
import { CompassScene } from "../CompassScene/CompassScene";
import { CountedScene } from "../CountedScene/CountedScene";
import { HowItWorksClosing } from "../HowItWorksClosing/HowItWorksClosing";
import { HowItWorksHero } from "../HowItWorksHero/HowItWorksHero";
import { HowItWorksRules } from "../HowItWorksRules/HowItWorksRules";
import { MatchScene } from "../MatchScene/MatchScene";
import { OrientationScene } from "../OrientationScene/OrientationScene";
import { PercentScene } from "../PercentScene/PercentScene";
import { TopicScene } from "../TopicScene/TopicScene";
import { WeightScene } from "../WeightScene/WeightScene";

// How the algorithm works, on one small example quiz. After what an
// orientation and the weight of a topic are, the reader answers the quiz, and
// every scene under it draws the next step of the calculation from the same
// answers.
export const HowItWorksPage = () => {
  const { i18n } = useLingui();
  const { own, shown, isOwn, answer, change, restart } = useHolidayAnswers();
  const quiz = toHolidayQuiz(i18n);
  const result = getHolidayResult(quiz, shown);

  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-16 px-4 pt-4 pb-8 md:gap-28 md:pt-8 md:pb-24">
      <HowItWorksHero />
      <OrientationScene orientations={quiz.orientations} />
      <WeightScene quiz={quiz} />
      <AnswerScene
        quiz={quiz}
        answers={own}
        onAnswer={answer}
        onRestart={restart}
      />
      <PercentScene result={result} isOwn={isOwn} />
      <AxisScene result={result} isOwn={isOwn} />
      <CompassScene
        quiz={quiz}
        answers={shown}
        result={result}
        isOwn={isOwn}
        onChange={change}
      />
      <MatchScene result={result} isOwn={isOwn} />
      <TopicScene quiz={quiz} answers={shown} isOwn={isOwn} />
      <CountedScene />
      <HowItWorksRules />
      <HowItWorksClosing colors={quiz.orientations.map(({ color }) => color)} />
    </div>
  );
};
