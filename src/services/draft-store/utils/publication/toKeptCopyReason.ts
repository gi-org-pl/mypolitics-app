import type { KeptCopyReason } from "@/types/draft-store";
import type { RemoteError } from "@/types/survey-publish";

// Why the account keeps a copy it did not delete, from the API's refusal:
// the reasons an author can act on by name, any other as "refused".
export const toKeptCopyReason = (error: RemoteError): KeptCopyReason => {
  switch (error) {
    case "signed-out":
    case "forbidden":
    case "not-draft":
      return error;
    default:
      return "refused";
  }
};
