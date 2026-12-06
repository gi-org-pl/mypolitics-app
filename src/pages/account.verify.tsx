import type { MetaArgs } from "react-router";
import { EmailVerificationFlow } from "@/components/account/EmailVerificationFlow/EmailVerificationFlow";
import { VERIFY_EMAIL_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useHashToken } from "@/utils/account/email-link/useHashToken";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: VERIFY_EMAIL_HEAD, path: PATHS.verifyEmail, noIndex: true },
    matches,
  );

// The page of the confirmation link at /account/verify: the e-mail of the
// registration opens it with `#token=`, which leaves the address at once.
// It is the same whether signed in or not: the link works for whoever holds
// it. The card appears once the token is read, after the page mounts.
// A link opened while the page is open starts the card over.
export default function VerifyEmailPage() {
  const { isRead, token } = useHashToken();

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      {isRead && <EmailVerificationFlow key={token} token={token} />}
    </div>
  );
}
