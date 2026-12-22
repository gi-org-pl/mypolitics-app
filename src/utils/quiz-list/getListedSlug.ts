import type { QuizListItem } from "@/services/api/schemas/quizListItem";
import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

// The slug a quiz of the list is linked by: the first of its slugs.
export const getListedSlug = ({
  slugs,
}: Pick<QuizListItem, "slugs">): string | undefined =>
  trimmedTextSchema.safeParse(slugs?.[0]).data;
