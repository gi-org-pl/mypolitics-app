import { z } from "zod";

// The body of a refusal of the API: `{ statusCode, error, message, context? }`,
// and for a request that failed validation `violations`, the messages by
// field. Only what the app reads is kept; anything else is dropped.
export const accountErrorResponseSchema = z.object({
  message: z.string().optional().catch(undefined),
  context: z
    .object({
      reason: z.string().optional().catch(undefined),
      currentTermsVersion: z.string().optional().catch(undefined),
    })
    .nullish()
    .catch(undefined),
  violations: z.record(z.string(), z.unknown()).optional().catch(undefined),
});
