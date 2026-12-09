import {
  Agreement,
  type ComparedQuestion,
  type ComparisonCounts,
} from "@/types/comparison";

// How the questions of a comparison stand, counted: by how the two sides
// stand on each, and how many the other side has an answer to.
export const getComparisonCounts = (
  compared: readonly Pick<ComparedQuestion, "agreement" | "otherAnswers">[],
): ComparisonCounts => {
  const count = (agreement: Agreement) =>
    compared.filter((question) => question.agreement === agreement).length;

  return {
    agreements: {
      [Agreement.Agree]: count(Agreement.Agree),
      [Agreement.Disagree]: count(Agreement.Disagree),
      [Agreement.Neither]: count(Agreement.Neither),
    },
    answered: compared.filter(({ otherAnswers }) => otherAnswers.length > 0)
      .length,
    total: compared.length,
  };
};
