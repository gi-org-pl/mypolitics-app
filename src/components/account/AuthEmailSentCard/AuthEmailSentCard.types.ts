import type { AuthNoticeProps } from "@/components/account/AuthNotice/AuthNotice.types";

export interface AuthEmailSentCardProps {
  description: string; // where the link went
  resendLabel: string;
  notice?: AuthNoticeProps; // what the last "send again" ended in
  isResending: boolean;
  signInHref: string;
  headingLevel?: 1 | 2;
  onResend: () => void;
}
