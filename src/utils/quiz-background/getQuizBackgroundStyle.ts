import { QUIZ_BACKGROUND_STYLES } from "@/constants/quiz-background";
import type { QuizBackgroundStyle } from "@/types/quiz-background";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

// The style of a quiz's background, picked by the hash of its slug: the same
// quiz always gets the same style.
export const getQuizBackgroundStyle = (slug: string): QuizBackgroundStyle =>
  QUIZ_BACKGROUND_STYLES[getFnv1aHash(slug) % QUIZ_BACKGROUND_STYLES.length];
