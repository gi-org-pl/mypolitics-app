import { useLingui } from "@lingui/react/macro";
import { QuizToolbarTopic } from "./QuizToolbarTopic/QuizToolbarTopic";
import type { QuizToolbarTopicsProps } from "./QuizToolbarTopics.types";

// The topics of a quiz list, all in view: all quizzes or those of one topic.
// A row of pills, which goes onto more lines when it does not fit; on a
// phone a row of pictures with the names under them, three in a row on the
// narrowest phones, where six would leave no room for the names. A press on
// the only chosen topic takes it back. A list whose quizzes have no topic
// has no row.
export const QuizToolbarTopics = ({
  topics,
  onChange,
}: QuizToolbarTopicsProps) => {
  const { t } = useLingui();
  const chosen = topics.filter(({ isChosen }) => isChosen);

  if (topics.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={t`Temat`}
      className="flex flex-wrap gap-2 max-md:-mx-1 max-md:grid max-md:grid-cols-3 max-md:gap-x-0 max-md:min-[360px]:grid-cols-[repeat(auto-fit,minmax(3.25rem,1fr))]"
    >
      <QuizToolbarTopic
        label={t`Wszystkie`}
        isChosen={chosen.length === 0}
        onClick={() => onChange([])}
      />
      {topics.map(({ value, label, icon, isChosen }) => (
        <QuizToolbarTopic
          key={value}
          label={label}
          icon={icon}
          isChosen={isChosen}
          onClick={() =>
            onChange(isChosen && chosen.length === 1 ? [] : [value])
          }
        />
      ))}
    </div>
  );
};
