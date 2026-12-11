import { z } from "zod";

import { AUDIT_QUIZ_ACTIONS } from "@/constants/admin";
import type {
  AccountAuditAction,
  AccountAuditEntry,
  AccountRole,
} from "@/types/admin";

const ACTIONS: readonly string[] = [
  "ROLES_CHANGED",
  "SUSPENDED",
  "REINSTATED",
  "OWNER_ASSIGNED",
  "SURVEY_PUBLISHED",
  "SURVEY_SENT_BACK_FOR_FIXES",
  "SURVEY_REJECTED",
  "SURVEY_REMOVED",
  "SURVEY_REPLACED_BY_NEWER_VERSION",
  "MFA_RESET",
] satisfies AccountAuditAction[];

const ROLES: readonly string[] = ["CREATOR", "REVIEWER", "ADMIN"];

const roleListSchema = z
  .array(z.unknown())
  .transform((items) =>
    items.filter(
      (role): role is AccountRole =>
        typeof role === "string" && ROLES.includes(role),
    ),
  );

// What the details of an entry may carry. Each part is read on its own, so
// details of an unexpected shape leave that part out instead of failing the
// page.
const detailsSchema = z.object({
  surveyId: z.string().min(1).optional().catch(undefined),
  previous: roleListSchema.optional().catch(undefined),
  next: roleListSchema.optional().catch(undefined),
});

const toRoles = (
  details: z.infer<typeof detailsSchema>,
): AccountAuditEntry["roles"] =>
  details.previous && details.next
    ? { previous: details.previous, next: details.next }
    : undefined;

// One entry of GET /v1/account/:id/audit. An action the app does not know
// yet is kept without its name, so the history shows it as a change of
// some other kind; details are read only where the action has them.
export const accountAuditEntrySchema = z
  .object({
    id: z.string().min(1),
    actorAccountId: z.string().nullish(),
    targetAccountId: z.string().nullish(),
    action: z.string(),
    reason: z.string().nullish(),
    details: z.unknown().optional(),
    createdAt: z.string(),
  })
  .transform((entry): AccountAuditEntry => {
    const action = ACTIONS.includes(entry.action)
      ? (entry.action as AccountAuditAction)
      : undefined;
    const parsed = detailsSchema.safeParse(entry.details ?? {});
    const details = parsed.success ? parsed.data : {};

    return {
      id: entry.id,
      action,
      actorAccountId: entry.actorAccountId || undefined,
      targetAccountId: entry.targetAccountId || undefined,
      reason: entry.reason ?? "",
      createdAt: entry.createdAt,
      surveyId:
        action && AUDIT_QUIZ_ACTIONS.some((known) => known === action)
          ? details.surveyId
          : undefined,
      roles: action === "ROLES_CHANGED" ? toRoles(details) : undefined,
    };
  });

// A page of GET /v1/account/:id/audit.
export const accountAuditPageSchema = z
  .object({
    data: z.array(accountAuditEntrySchema),
    meta: z.object({
      page: z.number().int().min(1),
      pageSize: z.number().int().min(1),
      totalCount: z.number().int().min(0),
      totalPages: z.number().int().min(0),
    }),
  })
  .transform(({ data, meta }) => ({ entries: data, ...meta }));
