import { Plural, Trans, useLingui } from "@lingui/react/macro";

import pencilIcon from "@/assets/icons/pencil.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PersonKind } from "@/types/comparison";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { SummaryNamesProps } from "./SummaryNames.types";

// Who is compared, in words: the taker and the one other by name, or the
// taker and how many others there are. A friend's name - the default one or
// one given here - can be changed with the control centred beside it.
export const SummaryNames = ({ others, onRename }: SummaryNamesProps) => {
  const { t } = useLingui();
  const [other] = others;
  const isPair = others.length === 1;

  return (
    <p className="flex min-h-5.5 flex-wrap items-center gap-x-1 gap-y-0.5 text-base leading-5 font-bold text-gi-light-primary">
      <span className="text-gi-primary">{t`Ty`}</span>{" "}
      {isPair ? (
        <span className="min-w-0 wrap-break-word">
          <Trans>
            i <span className="text-gi-primary">{other.name}</span>
          </Trans>
        </span>
      ) : (
        <span>
          <Plural
            value={others.length}
            one="i # osoba"
            few="i # osoby"
            many="i # osób"
            other="i # osoby"
          />
        </span>
      )}
      {isPair && other.kind === PersonKind.Friend && onRename && (
        <button
          type="button"
          aria-label={t`Zmień nazwę: ${other.name}`}
          className={`flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gi-dark-ash text-gi-primary hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
          onClick={() => onRename(other.id)}
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
            style={getIconMaskStyle(pencilIcon)}
          />
        </button>
      )}
    </p>
  );
};
