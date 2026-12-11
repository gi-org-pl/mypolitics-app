import type {
  AccountActivityOutcome,
  AdminAccountActivityState,
} from "@/types/admin";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";

// What reading a page of sign-ins or sessions stands for: the page, or a
// failure that names the refusal when the API refused the panel.
export const toAccountActivityState = <Item>(
  outcome: AccountActivityOutcome<Item>,
): Exclude<AdminAccountActivityState<Item>, { kind: "loading" }> =>
  outcome.kind === "listed"
    ? { kind: "ready", page: outcome.page }
    : { kind: "failed", refusal: toAdminRefusal(outcome.kind) };
