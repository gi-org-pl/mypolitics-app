import { z } from "zod";

import { SURVEY_REVIEW_STATUSES } from "@/constants/admin";

// One quiz of GET /v1/survey/all. A status the app does not know yet keeps
// the quiz out of the list rather than failing the whole list.
const adminSurveyItemSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  status: z.enum(SURVEY_REVIEW_STATUSES).optional().catch(undefined),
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
