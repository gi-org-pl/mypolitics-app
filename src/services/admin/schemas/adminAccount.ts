import { z } from "zod";

import type { AccountRole } from "@/types/admin";

const ROLES: readonly string[] = ["CREATOR", "REVIEWER", "ADMIN"];

const isRole = (role: unknown): role is AccountRole =>
  typeof role === "string" && ROLES.includes(role);

// One account of the admin endpoints. A role the app does not know yet is
// left out; a name that is empty or missing is no name.
export const adminAccountSchema = z.object({
  id: z.string().min(1),
  email: z.string(),
  name: z
    .string()
    .nullish()
    .transform((name) => name?.trim() || undefined),
  roles: z.array(z.unknown()).transform((items) => items.filter(isRole)),
  status: z.enum(["ACTIVE", "SUSPENDED"]),
  emailVerified: z.boolean(),
  mfaEnabled: z.boolean(),
  createdAt: z.string(),
});

// A page of GET /v1/account.
export const adminAccountPageSchema = z
  .object({
    data: z.array(adminAccountSchema),
    meta: z.object({
      page: z.number().int().min(1),
      pageSize: z.number().int().min(1),
      totalCount: z.number().int().min(0),
      totalPages: z.number().int().min(0),
    }),
  })
  .transform(({ data, meta }) => ({ accounts: data, ...meta }));
