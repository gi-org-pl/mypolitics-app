import { useLingui } from "@lingui/react/macro";

import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { getQuizPalette } from "@/utils/quiz-background/getQuizPalette";

import { QuizLearnComparison } from "../../../QuizLearnComparison/QuizLearnComparison";
import { QuizLearnIdentity } from "../../../QuizLearnIdentity/QuizLearnIdentity";
import { QuizLearnMap } from "../../../QuizLearnMap/QuizLearnMap";
import { getLearnMapQuadrants } from "../../utils/getLearnMapQuadrants";
import { getLearnPeople } from "../../utils/getLearnPeople";
import type { QuizLearnRowIllustrationProps } from "./QuizLearnRowIllustration.types";

// What a row shows: the animated illustration of its kind, drawn with the
// quiz's own colours, compass and archetype result - or, for a ranking, the real
// module of the first example at its natural size, inert. The numbers and
// the friend in the illustrations are example values.
export const QuizLearnRowIllustration = ({
  kind,
  survey,
  example,
}: QuizLearnRowIllustrationProps) => {
  const { t } = useLingui();
  const modules = example.resolved.modules;
  const people = getLearnPeople(survey);

  if (kind === "map") {
    const compass = modules.find((module) => module.type === "nolan_chart");

    return (
      <QuizLearnMap
        quadrants={getLearnMapQuadrants(compass)}
        centreLabel={compass?.labels.centre ?? t`Centrum`}
      />
    );
  }

  if (kind === "identity") {
    // The archetype's own result, not the leader of the header: in a quiz
    // whose header ranks candidates the leader is a candidate.
    const archetype = modules.find((module) => module.type === "archetype");

    return (
      <QuizLearnIdentity
        orientation={
          archetype?.entries[0]?.orientation ?? example.leader ?? people[0]
        }
        palette={getQuizPalette(
          survey.id,
          survey.orientations.map(({ color }) => color),
        ).slice(0, 3)}
      />
    );
  }

  if (kind === "ranking") {
    const ranking = modules.find((module) => module.type === "horizontal_bar");

    return ranking === undefined ? null : (
      <div inert>
        <ResultsColumns modules={[ranking]} />
      </div>
    );
  }

  return (
    <QuizLearnComparison
      people={people}
      friend={{ ...people[1], name: t`Znajomy` }}
    />
  );
};
