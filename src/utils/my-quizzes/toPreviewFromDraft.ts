import type { MyQuizPreview } from "@/types/my-quizzes";
import type { QuizDraft } from "@/types/quiz-draft";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

// What a card of the author's list draws for a draft of this browser: its
// orientations in the quiz's order, without those the author hid, with their
// pictures (read from the app's own image host) and colours, and its
// questions.
export const toPreviewFromDraft = (draft: QuizDraft): MyQuizPreview => {
  const orientations = [...draft.orientations]
    .sort((a, b) => a.position - b.position)
    .filter(
      (orientation) =>
        readSetting<boolean>(orientation.config, "hidden", "boolean") !== true,
    )
    .map((orientation) => ({
      imageUrl: toOwnImageUrl(
        readSetting<string>(orientation.config, "image", "string"),
      ),
      color: readSetting<string>(orientation.config, "color", "string"),
    }));

  return {
    colors: orientations.flatMap(({ color }) => (color ? [color] : [])),
    orientations,
    questionCount: draft.questions.length,
  };
};
