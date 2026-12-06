import { accountResponseSchema } from "@/services/auth/schemas/account";
import type { Account } from "@/types/auth";

// The account of an answer of GET /v1/account/me, or undefined when the
// answer cannot be read.
export const readAccount = (data: unknown): Account | undefined => {
  const parsed = accountResponseSchema.safeParse(data);

  if (!parsed.success) return undefined;

  const { emailVerifiedAt, termsAcceptedAt, ...account } = parsed.data;

  return {
    ...account,
    emailVerified: emailVerifiedAt !== null,
    ...(termsAcceptedAt ? { termsAcceptedAt } : {}),
  };
};
