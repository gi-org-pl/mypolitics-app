import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";

import { AdminLoadError } from "../AdminLoadError/AdminLoadError";
import { AdminNotice } from "../AdminNotice/AdminNotice";
import { AdminAccountFacts } from "./AdminAccountFacts/AdminAccountFacts";
import { AdminAccountHeader } from "./AdminAccountHeader/AdminAccountHeader";
import { AdminAccountHistory } from "./AdminAccountHistory/AdminAccountHistory";
import { NOTICE_TEXTS } from "./AdminAccountView.constants";
import type { AdminAccountViewProps } from "./AdminAccountView.types";

// One account of the panel (/admin/accounts/:id): its head with the steps
// it allows, what the last step did, what the API tells of it, and its
// history. Grey blocks while it is read, a retry when it could not be, a way
// back when there is no such account.
export const AdminAccountView = ({
  state,
  history,
  suspension,
  isOwn,
  notice,
  onRetry,
  onOpen,
  onHistoryPageChange,
  onHistoryRetry,
}: AdminAccountViewProps) => {
  const { t, i18n } = useLingui();
  const historyHeadingId = useId();

  if (state.kind === "loading")
    return (
      <div
        aria-busy
        aria-label={t`Wczytujemy konto`}
        className="flex flex-col gap-4"
      >
        <div className="h-32 animate-pulse rounded-2xl bg-gi-ash" />
        <div className="h-48 animate-pulse rounded-2xl bg-gi-ash" />
      </div>
    );

  if (state.kind === "failed") return <AdminLoadError onRetry={onRetry} />;

  if (state.kind === "not-found")
    return (
      <div className={NOTICE_CARD_CLASS_NAME}>
        <h2 className="text-lg leading-[21px] font-bold">
          <Trans>Nie ma takiego konta</Trans>
        </h2>
        <Link
          to={PATHS.adminAccounts}
          className="font-bold underline underline-offset-2"
        >
          <Trans>Wróć do listy kont</Trans>
        </Link>
      </div>
    );

  const { account } = state;

  return (
    <article className="flex w-full flex-col gap-6 text-gi-primary">
      <AdminAccountHeader
        account={account}
        suspension={suspension}
        isOwn={isOwn}
        onOpen={onOpen}
      />
      {notice && <AdminNotice text={i18n._(NOTICE_TEXTS[notice])} />}
      <AdminAccountFacts account={account} />
      <section
        aria-labelledby={historyHeadingId}
        className="flex flex-col gap-3"
      >
        <h3 id={historyHeadingId} className="text-lg leading-[21px] font-bold">
          <Trans>Historia</Trans>
        </h3>
        <AdminAccountHistory
          state={history}
          accountId={account.id}
          accountName={account.name ?? account.email}
          onPageChange={onHistoryPageChange}
          onRetry={onHistoryRetry}
        />
      </section>
    </article>
  );
};
