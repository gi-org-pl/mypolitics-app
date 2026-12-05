import { Plural, Trans, useLingui } from "@lingui/react/macro";
import { FriendName } from "@/components/results/FriendName/FriendName";
import { PersonKind } from "@/types/comparison";
import type { SummaryNamesProps } from "./SummaryNames.types";

// Who is compared, in words: the taker - the viewer, "you", or the person of a
// link the result of the page belongs to - and the one other by name, or the
// taker and how many others there are. A single friend's name - the default
// one or one given here - can be changed in place.
export const SummaryNames = ({
  taker,
  others,
  onRename,
}: SummaryNamesProps) => {
  const { t } = useLingui();
  const [other] = others;
  const isPair = others.length === 1;
  const canRename = isPair && other.kind === PersonKind.Friend && onRename;

  return (
    <div
      data-testid="summary-names"
      className="flex min-h-5.5 flex-wrap items-center gap-x-1 gap-y-0.5 text-base leading-5 font-bold text-gi-light-primary"
    >
      <span className="min-w-0 wrap-break-word text-gi-primary">
        {taker?.name ?? t`Ty`}
      </span>{" "}
      {isPair && canRename && (
        <>
          <span>{t`i`}</span>{" "}
          <FriendName
            name={other.name}
            onRename={(name) => onRename(other.id, name)}
          />
        </>
      )}
      {isPair && !canRename && (
        <span className="min-w-0 wrap-break-word">
          <Trans>
            i <span className="text-gi-primary">{other.name}</span>
          </Trans>
        </span>
      )}
      {!isPair && (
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
    </div>
  );
};
