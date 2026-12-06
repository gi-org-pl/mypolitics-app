import { useLingui } from "@lingui/react/macro";

import type { ManualLinkProps } from "./ManualLink.types";

// The link of a comparison the browser refused to copy: written out in full,
// on as many lines as it takes, and selected whole with one press, so it can
// be copied by hand - as the identifier of the friend form is. Why it is
// shown is said under it, as a status.
export const ManualLink = ({ link }: ManualLinkProps) => {
  const { t } = useLingui();

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <span className="min-w-0 rounded-2xl bg-gi-ash px-4 py-2 text-xs leading-3.5 font-bold break-all text-gi-light-primary select-all">
        {link}
      </span>
      <p
        role="status"
        className="text-xs leading-[1.2] font-bold wrap-break-word text-gi-primary"
      >
        {t`Nie udało się skopiować. Zaznacz link i skopiuj go ręcznie.`}
      </p>
    </div>
  );
};
