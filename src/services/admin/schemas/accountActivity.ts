import { z } from "zod";

import type {
  AccountSession,
  AccountSignIn,
  SignInMethod,
} from "@/types/admin";

const METHODS: readonly string[] = ["password", "google"];

// A way of signing in the app does not know yet is read as none.
export const signInMethodSchema = z
  .string()
  .nullish()
  .transform((method): SignInMethod | undefined =>
    method && METHODS.includes(method) ? (method as SignInMethod) : undefined,
  );

const metaSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  totalCount: z.number().int().min(0),
  totalPages: z.number().int().min(0),
});

const signInSchema = z
  .object({ method: signInMethodSchema, signedInAt: z.string() })
  .transform((signIn): AccountSignIn => signIn);

const sessionSchema = z
  .object({
    id: z.string().min(1),
    method: signInMethodSchema,
    startedAt: z.string().nullish(),
    expiresAt: z.string(),
  })
  .transform(
    ({ startedAt, ...session }): AccountSession => ({
      ...session,
      startedAt: startedAt ?? undefined,
    }),
  );

// A page of GET /v1/account/:id/sign-ins.
export const accountSignInPageSchema = z
  .object({ data: z.array(signInSchema), meta: metaSchema })
  .transform(({ data, meta }) => ({
    items: data,
    page: meta.page,
    totalPages: meta.totalPages,
  }));

// A page of GET /v1/account/:id/sessions.
export const accountSessionPageSchema = z
  .object({ data: z.array(sessionSchema), meta: metaSchema })
  .transform(({ data, meta }) => ({
    items: data,
    page: meta.page,
    totalPages: meta.totalPages,
  }));
