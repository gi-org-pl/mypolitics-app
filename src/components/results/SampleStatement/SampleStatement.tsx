import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";

interface SampleStatementProps {
  texts: readonly string[]; // every statement of the scene
  index: number; // the one that is asked now
}

// The statement a scene asks for an answer to, in the bubble of the
// questionnaire. All of its statements lie in one place, so the bubble has
// the size of the longest and nothing moves from one to the next.
export const SampleStatement = ({ texts, index }: SampleStatementProps) => (
  <div className="grid min-w-0 [&_p]:flex [&_p]:grow [&_p]:items-center [&_p]:py-4">
    {texts.map((text, place) => (
      <div
        key={text}
        className={`col-start-1 row-start-1 flex min-w-0 ${place === index ? FADE_IN_CLASS_NAME : "invisible opacity-0"}`}
      >
        <SurveyQuestion question={text} />
      </div>
    ))}
  </div>
);
