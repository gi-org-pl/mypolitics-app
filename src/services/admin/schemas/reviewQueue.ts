import { z } from "zod";

import { SURVEY_REVIEW_STATUSES } from "@/constants/admin";
import type { ReviewQueueItem } from "@/types/admin";

// An id or a note of the API, where null and an empty text mean none.
const optionalText = z
  .string()
  .nullish()
  .transform((text) => text?.trim() || undefined);

// The texts of a list; anything else in it, or no list, is left out.
const textList = z
  .array(z.unknown())
  .catch([])
  .transform((texts) =>
    texts.filter((text): text is string => typeof text === "string"),
  );

// One quiz of GET /v1/survey/review-queue. A type the app does not know is
// no type; a status it does not know keeps the quiz out of the page.
const reviewQueueItemSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  type: z.enum(["OFFICIAL", "COMMUNITY"]).optional().catch(undefined),
  status: z.enum(SURVEY_REVIEW_STATUSES).optional().catch(undefined),
  isPublic: z.boolean(),
  tags: textList,
  slugs: textList,
  ownerAccountId: optionalText,
  previousVersionId: optionalText,
  reviewNote: optionalText,
  createdAt: z.string(),
});

// One quiz of the review queue, or of GET /v1/survey/:id/review, which has
// the same shape; undefined when the app cannot read it.
export const readReviewQueueItem = (
  item: unknown,
): ReviewQueueItem | undefined => {
  const parsed = reviewQueueItemSchema.safeParse(item);

  return parsed.success && parsed.data.status
    ? { ...parsed.data, status: parsed.data.status }
    : undefined;
};

const toItems = (items: unknown[]): ReviewQueueItem[] =>
  items.flatMap((item) => readReviewQueueItem(item) ?? []);

// A page of the review queue: the quizzes the app can read, in the order of
// the API (oldest first), and where the page is. A quiz the app cannot read
// is left out rather than failing the page; the counts stay the API's.
export const reviewQueuePageSchema = z
  .object({
    data: z.array(z.unknown()).transform(toItems),
    meta: z.object({
      page: z.number().int().min(1),
      pageSize: z.number().int().min(1),
      totalCount: z.number().int().min(0),
      totalPages: z.number().int().min(0),
    }),
  })
  .transform(({ data, meta }) => ({ items: data, ...meta }));
