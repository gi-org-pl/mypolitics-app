import { z } from "zod";

// The parts of GET /v1/survey/:id the review view reads besides the quiz
// itself: whether it is listed once approved, and its slugs, the main one
// first. None fails the reading: a visibility that is not true or false is
// left out - the status pill then takes the quiz as listed, as it does where
// the list does not know; slugs that are not a list of texts count as none,
// and an entry that is not text is dropped.
export const adminSurveyDetailsSchema = z.object({
  isPublic: z.boolean().optional().catch(undefined),
  slugs: z
    .array(z.unknown())
    .transform((items) =>
      items.filter((item): item is string => typeof item === "string"),
    )
    .catch([]),
});
