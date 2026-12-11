import { z } from "zod";

// What the API answers when it refuses to remove an orientation or a
// category that a live question or an axis still uses (409): the API ids of
// what uses it. A category is used by questions only, so either list may be
// missing, but not both.
export const inUseConflictSchema = z.object({
  context: z
    .object({
      questionIds: z.array(z.string()).optional(),
      axisIds: z.array(z.string()).optional(),
    })
    .refine(
      ({ questionIds, axisIds }) =>
        questionIds !== undefined || axisIds !== undefined,
    ),
});
