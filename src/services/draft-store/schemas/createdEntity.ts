import { z } from "zod";

// What the API answers to a write that makes something (a survey, a result
// section), as far as the editor reads it: the id the API gave it.
export const createdEntitySchema = z.object({ id: z.string().min(1) });
