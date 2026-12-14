import { z } from "zod";

// What the API's status endpoint answers, as far as the editor reads it: the
// version of the API.
export const apiStatusSchema = z.object({ version: z.string().min(1) });
