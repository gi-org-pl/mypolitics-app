import type { BundleSurvey } from "@/services/api/schemas/quizBundle";
import type { QuizBundleDescriptions } from "@/types/quiz-mock";

// The survey of a bundle with the descriptions given for it, in Polish: its
// own, and those of its orientations, each found by its type and its Polish
// name - every orientation of that name gets it. What is given none keeps
// what it has. A description for a name the quiz does not have, or an empty
// one, throws: a renamed orientation must not lose its description unnoticed.
export const toBundleDescriptions = <
  Survey extends Pick<BundleSurvey, "description" | "orientations">,
>(
  survey: Survey,
  { quiz, orientations: byType = {} }: QuizBundleDescriptions,
): Survey => {
  const names = new Set(
    survey.orientations.map(
      ({ type, generalName }) => `${type} ${generalName.pl}`,
    ),
  );

  if (quiz !== undefined && quiz.trim() === "") {
    throw new Error("The description of the quiz is empty");
  }

  for (const [type, byName = {}] of Object.entries(byType)) {
    for (const [name, description] of Object.entries(byName)) {
      if (!names.has(`${type} ${name}`)) {
        throw new Error(`No ${type} orientation named "${name}"`);
      }
      if (description.trim() === "") {
        throw new Error(`The description of "${name}" is empty`);
      }
    }
  }

  return {
    ...survey,
    description:
      quiz === undefined
        ? survey.description
        : { ...survey.description, pl: quiz },
    orientations: survey.orientations.map((orientation) => {
      const description =
        orientation.generalName.pl === undefined
          ? undefined
          : byType[orientation.type]?.[orientation.generalName.pl];

      return description === undefined
        ? orientation
        : {
            ...orientation,
            description: { ...orientation.description, pl: description },
          };
    }),
  };
};
