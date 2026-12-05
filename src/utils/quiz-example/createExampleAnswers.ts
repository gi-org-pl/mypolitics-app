import type { ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { createMulberry32 } from "@/utils/number/createMulberry32";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

// A random answer set of a quiz: each question answered with one of its own
// answers, drawn from a generator seeded with the hash of "slug:seed". The
// same quiz and seed always give the same set, on the server and in the
// browser. A question without answers is skipped.
export const createExampleAnswers = (
  survey: Pick<Survey, "questions">,
  slug: string,
  seed: number,
): ResultAnswer[] => {
  const random = createMulberry32(getFnv1aHash(`${slug}:${seed}`));

  return survey.questions.flatMap(({ id, possibleAnswers }) =>
    possibleAnswers.length === 0
      ? []
      : [
          {
            questionId: id,
            answerId:
              possibleAnswers[Math.floor(random() * possibleAnswers.length)].id,
          },
        ],
  );
};
