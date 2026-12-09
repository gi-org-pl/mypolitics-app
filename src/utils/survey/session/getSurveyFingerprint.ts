import type { Survey } from "@/types/survey";

// A short hash (cyrb53) of a text: not secret, only the same for the same
// text and different for a text that differs.
const hash = (text: string): string => {
  let first = 0xde_ad_be_ef;
  let second = 0x41_c6_ce_57;

  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);

    first = Math.imul(first ^ code, 2_654_435_761);
    second = Math.imul(second ^ code, 1_597_334_677);
  }

  first =
    Math.imul(first ^ (first >>> 16), 2_246_822_507) ^
    Math.imul(second ^ (second >>> 13), 3_266_489_909);
  second =
    Math.imul(second ^ (second >>> 16), 2_246_822_507) ^
    Math.imul(first ^ (first >>> 13), 3_266_489_909);

  return (4_294_967_296 * (2_097_151 & second) + (first >>> 0)).toString(36);
};

// What the quiz asks and how it counts, and nothing that is only its wording:
// the same quiz read in another language has the same fingerprint, and a
// quiz whose questions, answers, categories, axes or orientations changed
// has another. The API does not send a version of a quiz, so this stands in
// for it. A session made for another fingerprint is never continued.
export const getSurveyFingerprint = (survey: Survey): string =>
  hash(
    JSON.stringify([
      survey.id,
      survey.orientations.map(({ id }) => id),
      survey.categories.map(({ id, weight, isHidden }) => [
        id,
        weight,
        isHidden,
      ]),
      survey.axes.map(
        ({ id, type, positiveOrientationIds, negativeOrientationIds }) => [
          id,
          type,
          positiveOrientationIds,
          negativeOrientationIds,
        ],
      ),
      survey.questions.map(
        ({ id, categoryId, answerType, possibleAnswers }) => [
          id,
          categoryId,
          answerType,
          possibleAnswers.map(
            ({ id: answerId, weight, orientationIds, step }) => [
              answerId,
              weight,
              orientationIds,
              step,
            ],
          ),
        ],
      ),
    ]),
  );
