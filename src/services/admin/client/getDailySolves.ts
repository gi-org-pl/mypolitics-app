import { DAILY_SOLVES_ENDPOINT } from "@/constants/admin-statistics";
import { dailySolvesSchema } from "@/services/admin/schemas/dailySolves";
import { apiClient } from "@/services/api/client/apiClient";
import type { DailySolvesOutcome } from "@/types/admin-statistics";

// The solves of every quiz on each of the last 90 days. The API gives them
// to anyone and keeps them for five minutes, so no session is needed. Never
// rejects.
export const getDailySolves = async (
  signal?: AbortSignal,
): Promise<DailySolvesOutcome> => {
  try {
    const { data } = await apiClient.get<unknown>(DAILY_SOLVES_ENDPOINT, {
      signal,
    });
    const report = dailySolvesSchema.safeParse(data);

    return report.success
      ? { kind: "read", report: report.data }
      : { kind: "failed" };
  } catch {
    return { kind: "failed" };
  }
};
