import { z } from "zod";

import { SURVEY_REVIEW_STATUSES } from "@/constants/admin";
import type { ProjectVersion } from "@/types/admin-versions";

const versionSchema = z.object({
  id: z.string().min(1),
  status: z.enum(SURVEY_REVIEW_STATUSES),
  previousVersionId: z.string().nullable().default(null),
  createdAt: z.string(),
});

// A page of GET /v1/project/:id/history as the versions of the quiz, newest
// first. The API does not number them, so they are counted from the oldest;
// one the app cannot read is left out and the others keep their numbers.
export const projectVersionsSchema = z
  .object({
    data: z.array(z.unknown()),
    meta: z.object({ totalCount: z.number().int().min(0) }),
  })
  .transform(({ data, meta }): ProjectVersion[] =>
    data.flatMap((item, index) => {
      const version = versionSchema.safeParse(item);

      return version.success
        ? [{ ...version.data, number: meta.totalCount - index }]
        : [];
    }),
  );
