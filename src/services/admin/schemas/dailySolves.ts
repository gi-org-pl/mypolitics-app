import { z } from "zod";

import type { DailySolvesReport } from "@/types/admin-statistics";

const seriesSchema = z.object({
  projectId: z.string().nullable(),
  type: z.enum(["OFFICIAL", "COMMUNITY"]).optional().catch(undefined),
  counts: z.array(z.number().int().nonnegative()).min(1),
});

// The answer of GET /v1/survey/stats/daily.
export const dailySolvesSchema = z
  .object({
    to: z.iso.datetime({ offset: true }),
    series: z.array(seriesSchema),
  })
  .transform(
    ({ to, series }): DailySolvesReport => ({
      to,
      series: series.map(({ projectId, ...solves }) => ({
        ...solves,
        projectId: projectId ?? undefined,
      })),
    }),
  );
