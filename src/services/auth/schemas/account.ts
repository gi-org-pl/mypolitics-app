import { z } from "zod";

const languages = ["pl", "en"] as const;
const roles = ["CREATOR", "REVIEWER", "ADMIN"] as const;
const signInMethods = ["password", "google"] as const;

// GET /v1/account/me. The identity and the flags have to be there; a value
// of an enumeration the app does not know yet falls back instead of failing
// the whole session: an unknown language to Polish, an unknown sign-in method
// to the password, an unknown role is dropped.
export const accountResponseSchema = z.object({
  id: z.string().min(1),
  email: z.string().min(1),
  name: z.string(),
  language: z.enum(languages).catch("pl"),
  emailVerifiedAt: z.string().nullable(),
  signedInWith: z.enum(signInMethods).catch("password"),
  termsUpToDate: z.boolean(),
  // Shown on the account page only: a date that cannot be read is left out.
  termsAcceptedAt: z.string().min(1).nullish().catch(null),
  mfaEnabled: z.boolean(),
  roles: z
    .array(z.unknown())
    .transform((values) =>
      values.filter((value): value is (typeof roles)[number] =>
        roles.includes(value as (typeof roles)[number]),
      ),
    ),
});

// The 202 answer of POST /v1/session for an account with two-factor sign-in.
export const mfaRequiredResponseSchema = z.object({
  mfaRequired: z.literal(true),
  challenge: z.string().min(1),
});
