import { z } from "zod";

const surveyIdSchema = z.object({ id: z.string().trim().min(1) });

// The identifier a survey reply of the API names, which a quiz read by its
// slug is known by from then on; nothing when the reply names none.
export const readSurveyId = (response: unknown): string | undefined => {
  const parsed = surveyIdSchema.safeParse(response);

  return parsed.success ? parsed.data.id : undefined;
};
