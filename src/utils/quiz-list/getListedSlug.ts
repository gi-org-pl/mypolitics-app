import type { QuizListItem } from "@/services/api/schemas/quizListItem";
import { isQuizAddress } from "@/utils/quiz-slugs/isQuizAddress";
import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

// The slug a quiz of the list is linked by: the first of its slugs that the
// app opens a quiz at.
export const getListedSlug = ({
  slugs,
}: Pick<QuizListItem, "slugs">): string | undefined =>
  slugs
    ?.map((slug) => trimmedTextSchema.safeParse(slug).data)
    .find((slug) => slug !== undefined && isQuizAddress(slug));
