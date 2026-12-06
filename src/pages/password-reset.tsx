import type { MetaArgs } from "react-router";
import { PasswordResetFlow } from "@/components/account/PasswordResetFlow/PasswordResetFlow";
import { PASSWORD_RESET_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useHashToken } from "@/utils/account/email-link/useHashToken";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: PASSWORD_RESET_HEAD, path: PATHS.passwordReset, noIndex: true },
    matches,
  );

// The page of a new password at /password-reset: "Nie pamiętasz hasła?"
// leads here, and the link of the e-mail opens it with `#token=`, which
// leaves the address at once. It is the same whether signed in or not: the
// link works for whoever holds it. The card appears once the token is read,
// after the page mounts.
// A link opened while the page is open starts the card over.
export default function PasswordResetPage() {
  const { isRead, token } = useHashToken();

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      {isRead && <PasswordResetFlow key={token} token={token} />}
    </div>
  );
}
