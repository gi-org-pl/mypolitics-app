import type { AdminAccountIdentityProps } from "./AdminAccountIdentity.types";

// Who an account is: the name in bold with the e-mail under it, or the
// e-mail alone in bold when the account has no name. Both wrap, so a long
// address never widens the list.
export const AdminAccountIdentity = ({
  account: { name, email },
}: AdminAccountIdentityProps) => (
  <span className="flex min-w-0 flex-col gap-0.5 text-left whitespace-normal">
    <span className="text-base leading-5 font-bold wrap-break-word text-gi-primary">
      {name ?? email}
    </span>
    {name && (
      <span className="text-sm leading-4 font-normal wrap-anywhere text-gi-primary/70">
        {email}
      </span>
    )}
  </span>
);
