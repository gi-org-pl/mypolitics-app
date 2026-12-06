import { Trans, useLingui } from "@lingui/react/macro";

import { toDateTime } from "@/utils/date/toDateTime";

import type { AdminAccountSuspensionProps } from "./AdminAccountSuspension.types";

// Since when a suspended account is suspended and why, as its history
// tells it, on the red of the suspended status. Both wrap.
export const AdminAccountSuspension = ({
  suspension: { reason, createdAt },
}: AdminAccountSuspensionProps) => {
  const { i18n } = useLingui();
  const date = (
    <time dateTime={createdAt}>{toDateTime(createdAt, i18n.locale)}</time>
  );

  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-gi-red/8 px-4 py-3 text-sm leading-5 wrap-break-word text-gi-primary">
      <p className="font-bold">
        <Trans>Zawieszone od {date}</Trans>
      </p>
      {reason && (
        <p>
          <Trans>Powód: {reason}</Trans>
        </p>
      )}
    </div>
  );
};
