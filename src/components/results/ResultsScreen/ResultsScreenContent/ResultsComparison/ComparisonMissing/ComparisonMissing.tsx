import { Trans } from "@lingui/react/macro";

import infoIcon from "@/assets/icons/info.svg";

import type { ComparisonMissingProps } from "./ComparisonMissing.types";

// The line that says whose results a comparison could not read - an
// identifier of a link that does not exist, or a result removed since - so
// the others are compared without them. The info mark and one sentence, as
// the line under the field of a friend; a status, read out without taking
// the focus.
export const ComparisonMissing = ({ names }: ComparisonMissingProps) => {
  const list = names.join(", ");

  return (
    <p role="status" className="flex w-full min-w-0 items-center gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gi-primary/10">
        <img src={infoIcon} alt="" className="opacity-50" />
      </span>
      <span className="min-w-0 text-xs leading-[1.2] font-bold wrap-break-word text-gi-primary">
        <Trans>Nie udało się wczytać wyniku: {list}</Trans>
      </span>
    </p>
  );
};
