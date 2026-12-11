import axios, { type AxiosInstance } from "axios";

import { ADMIN_ENDPOINTS } from "@/constants/admin";
import {
  surveySlugsRefusalSchema,
  surveySlugsSchema,
} from "@/services/admin/schemas/surveySlugs";
import { toAdminFailure } from "@/services/admin/utils/toAdminFailure";
import type { SurveySlugsOutcome } from "@/types/admin";

// The slugs a refusal of the API names (`context.slugs`); none when it names
// none.
const toRefusedSlugs = (error: unknown): string[] => {
  const data = axios.isAxiosError(error) ? error.response?.data : undefined;
  const parsed = surveySlugsRefusalSchema.safeParse(data ?? {});

  return parsed.success ? (parsed.data.context?.slugs ?? []) : [];
};

// Replaces the slugs of a quiz with the given list, the main one first
// (PUT /v1/survey/:id/slugs, ADMIN or REVIEWER); an empty list takes every
// slug off. The API trims them, lower-cases them and answers with what it
// keeps; an answer without them keeps the slugs sent. A slug of another quiz
// (409) is taken and a reserved one (422 naming slugs) is reserved, each
// with the slugs the API named; any other refusal is a failure of the panel,
// and an answer the app cannot read is a failure.
export const setSurveySlugs = async (
  http: AxiosInstance,
  surveyId: string,
  slugs: readonly string[],
): Promise<SurveySlugsOutcome> => {
  let data: unknown;

  try {
    ({ data } = await http.put<unknown>(ADMIN_ENDPOINTS.surveySlugs(surveyId), {
      slugs,
    }));
  } catch (error) {
    const failure = toAdminFailure(error);
    const refused = toRefusedSlugs(error);

    if (failure.kind === "conflict") return { kind: "taken", slugs: refused };
    if (failure.kind === "invalid" && refused.length > 0)
      return { kind: "reserved", slugs: refused };

    return failure;
  }

  const parsed = surveySlugsSchema.safeParse(data || {});

  return parsed.success
    ? { kind: "saved", slugs: parsed.data.slugs ?? [...slugs] }
    : { kind: "failed" };
};
