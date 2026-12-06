import { z } from "zod";

const statuses = ["DRAFT", "IN_REVIEW", "APPROVED"] as const;

// One quiz of GET /v1/survey/all. A status the app does not know yet keeps
// the quiz out of the list rather than failing the whole list.
const adminSurveyItemSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  status: z.enum(statuses).optional().catch(undefined),
});

export const adminSurveyListResponseSchema = z
  .array(z.unknown())
  .transform((items) =>
    items.flatMap((item) => {
      const parsed = adminSurveyItemSchema.safeParse(item);

      return parsed.success && parsed.data.status
        ? [{ ...parsed.data, status: parsed.data.status }]
        : [];
    }),
  );
