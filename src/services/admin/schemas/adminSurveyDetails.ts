import { z } from "zod";

// The parts of GET /v1/survey/:id the review view reads besides the quiz
// itself: its description and whether it is listed once approved. Neither
// fails the reading: a description that is not text is left out, and so is
// a visibility that is not true or false - the status pill then takes the
// quiz as listed, as it does where the list does not know.
export const adminSurveyDetailsSchema = z.object({
  description: z
    .string()
    .transform((text) => text.trim() || undefined)
    .optional()
    .catch(undefined),
  isPublic: z.boolean().optional().catch(undefined),
});
