import { type AxiosInstance, HttpStatusCode } from "axios";

import { readAccountFailure } from "@/services/auth/utils/error/readAccountFailure";
import { toRequestFailure } from "@/services/auth/utils/error/toRequestFailure";
import type { EmailLinkOutcome, EmailLinkSubmission } from "@/types/auth";

// Sends the token of an e-mail link with the password set with it - the
// address confirmation or the password reset. A token that is wrong, used or
// expired answers 400, and so does a refused password, which leaves the link
// good. Neither signs the person in.
export const submitEmailLink = async (
  http: AxiosInstance,
  endpoint: string,
  { token, password }: EmailLinkSubmission,
): Promise<EmailLinkOutcome> => {
  try {
    await http.post<unknown>(endpoint, { token, password });

    return { kind: "done" };
  } catch (error) {
    const failure = readAccountFailure(error);

    if (
      failure.kind === "reply" &&
      failure.status === HttpStatusCode.BadRequest &&
      !failure.invalidFields.includes("password")
    )
      return { kind: "invalid-token" };

    return toRequestFailure(failure);
  }
};
