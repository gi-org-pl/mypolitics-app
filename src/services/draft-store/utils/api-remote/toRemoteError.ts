import axios, { HttpStatusCode } from "axios";

import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { inUseConflictSchema } from "@/services/draft-store/schemas/inUseConflict";
import type { RemoteError } from "@/types/survey-publish";

const ERRORS: Partial<Record<number, RemoteError>> = {
  [HttpStatusCode.Unauthorized]: "signed-out",
  [HttpStatusCode.Forbidden]: "forbidden",
  [HttpStatusCode.Conflict]: "not-draft",
};

// Whether a conflict is the API's refusal to remove an orientation or a
// category that a question or an axis still uses.
const isInUse = (error: unknown): boolean =>
  axios.isAxiosError(error) &&
  inUseConflictSchema.safeParse(error.response?.data).success;

// What a failed step of a send means for the editor. No answer or a server
// error: try again later. A refusal the editor has no word of its own for
// (validation, a missing survey) is "refused"; so is an answer the editor
// cannot read, or a check of its own that failed.
export const toRemoteError = (error: unknown): RemoteError => {
  const failure = readAccountFailure(error);

  if (failure.kind === "no-reply")
    return axios.isAxiosError(error) ? "unreachable" : "refused";

  if (failure.status >= HttpStatusCode.InternalServerError)
    return "unreachable";

  if (failure.status === HttpStatusCode.Conflict && isInUse(error))
    return "in-use";

  return ERRORS[failure.status] ?? "refused";
};
