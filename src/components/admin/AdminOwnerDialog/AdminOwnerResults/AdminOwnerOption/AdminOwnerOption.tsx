import { Trans } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { AdminOwnerOptionProps } from "./AdminOwnerOption.types";

// One account the quiz can be given to: its name (or its e-mail when it has
// none) and its e-mail, pressed when chosen. An account with an unconfirmed
// e-mail cannot own a quiz (the API refuses it), so it cannot be chosen and
// says why.
export const AdminOwnerOption = ({
  account,
  isSelected,
  onSelect,
}: AdminOwnerOptionProps) => (
  <li>
    <button
      type="button"
      aria-pressed={isSelected}
      disabled={!account.emailVerified}
      onClick={onSelect}
      className={`flex w-full flex-col items-start gap-0.5 rounded-2xl border px-4 py-3 text-left text-gi-primary disabled:cursor-not-allowed disabled:opacity-60 ${isSelected ? "border-gi-primary bg-gi-primary/8" : "border-gi-dark-ash hover:bg-gi-ash"} ${FOCUS_CLASS_NAME}`}
    >
      <span className="text-base leading-5 font-bold wrap-break-word">
        {account.name ?? account.email}
      </span>
      {account.name && (
        <span className="text-sm leading-5 wrap-anywhere text-gi-dark-gray">
          {account.email}
        </span>
      )}
      {!account.emailVerified && (
        <span className="text-sm leading-5 text-gi-dark-gray">
          <Trans>Niepotwierdzony e-mail</Trans>
        </span>
      )}
    </button>
  </li>
);
