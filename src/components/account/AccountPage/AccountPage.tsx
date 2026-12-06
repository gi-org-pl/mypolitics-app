import { useLingui } from "@lingui/react/macro";

import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";
import { AccountRowGroup } from "@/components/account/AccountRowGroup/AccountRowGroup";

import { AccountLanguageRow } from "./AccountLanguageRow/AccountLanguageRow";
import { AccountNameRow } from "./AccountNameRow/AccountNameRow";
import type { AccountPageProps } from "./AccountPage.types";
import { AccountQuizzesRow } from "./AccountQuizzesRow/AccountQuizzesRow";
import { AccountSignInGroup } from "./AccountSignInGroup/AccountSignInGroup";
import { AccountTermsRow } from "./AccountTermsRow/AccountTermsRow";
import { SignOutEverywhereModal } from "./SignOutEverywhereModal/SignOutEverywhereModal";
import { useSignOutEverywhere } from "./utils/useSignOutEverywhere";

// The account of the signed-in person at /account: who they are, then the
// settings in groups of rows of one shape - how they sign in, what the
// e-mails call them and in which language, their quizzes and the terms. A
// setting whose dialog does not exist yet has no row, so nothing on the page
// is a control that does nothing.
export const AccountPage = ({ account, quizzes }: AccountPageProps) => {
  const { t } = useLingui();
  const signOutEverywhere = useSignOutEverywhere();

  return (
    <div className="mx-auto box-content flex max-w-160 flex-col gap-6 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      <div className="flex items-center gap-4 px-1">
        <AccountAvatar
          displayName={account.name}
          size="medium"
          className="bg-gi-ash"
        />
        <div className="flex min-w-0 flex-col">
          <h1 className="text-2xl leading-9 font-bold wrap-break-word text-gi-primary">
            {account.name}
          </h1>
          <span className="text-sm leading-5 wrap-break-word text-gi-primary/60">
            {account.email}
          </span>
        </div>
      </div>

      <AccountSignInGroup
        account={account}
        onSignOutEverywhere={signOutEverywhere.open}
      />

      <AccountRowGroup title={t`O Tobie`}>
        <AccountNameRow name={account.name} />
        <AccountLanguageRow language={account.language} />
      </AccountRowGroup>

      <AccountRowGroup title={t`Quizy i zasady`}>
        {quizzes && <AccountQuizzesRow count={quizzes.count} />}
        <AccountTermsRow acceptedAt={account.termsAcceptedAt} />
      </AccountRowGroup>

      <SignOutEverywhereModal
        isOpen={signOutEverywhere.isOpen}
        isBusy={signOutEverywhere.isBusy}
        error={signOutEverywhere.error}
        onConfirm={signOutEverywhere.confirm}
        onCancel={signOutEverywhere.close}
      />
    </div>
  );
};
