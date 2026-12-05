import { useLingui } from "@lingui/react/macro";

import { ComparisonMode, PersonKind } from "@/types/comparison";

import { AgreementSplit } from "./AgreementSplit/AgreementSplit";
import type { ComparisonSummaryProps } from "./ComparisonSummary.types";
import { SummaryActions } from "./SummaryActions/SummaryActions";
import { SummaryFriends } from "./SummaryFriends/SummaryFriends";
import { SummaryNames } from "./SummaryNames/SummaryNames";
import { SummaryPeople } from "./SummaryPeople/SummaryPeople";
import { SummaryScore } from "./SummaryScore/SummaryScore";

// What stands on top of a running comparison, for a friend, a group or an
// orientation: who is compared, how much they agree, and the actions - save
// the comparison as a link, end it.
//
// A taker and one friend also get the split of their questions under the
// score; a group gets its friends by name, to rename them or take them out. It is a container: the actions stand beside the text once there is
// room for both, and under everything else while it is narrow.
export const ComparisonSummary = ({
  mode,
  others,
  score,
  counts,
  isLinkCopied,
  onAdd,
  onRename,
  onRemove,
  onSaveLink,
  onEnd,
}: ComparisonSummaryProps) => {
  const { t } = useLingui();
  const taker = { id: "taker", kind: PersonKind.Taker, name: t`Ty` };
  const isPair = others.length === 1;

  return (
    <section aria-label={t`Zgodność`} className="@container w-full min-w-0">
      <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-gi-ash p-4">
        <SummaryPeople
          people={[taker, ...others]}
          size={isPair ? "regular" : "small"}
          onAdd={onAdd}
        />
        <div className="flex min-w-0 flex-1 basis-52 flex-col gap-1">
          <SummaryNames others={others} onRename={onRename} />
          <SummaryScore mode={mode} score={score} counts={counts} />
        </div>
        <div className="order-last w-full @2xl:order-none @2xl:w-auto">
          <SummaryActions
            isLinkCopied={isLinkCopied}
            onSaveLink={onSaveLink}
            onEnd={onEnd}
          />
        </div>
        {!isPair && onRename && onRemove && (
          <div className="w-full">
            <SummaryFriends
              friends={others}
              onRename={onRename}
              onRemove={onRemove}
            />
          </div>
        )}
        {isPair && mode === ComparisonMode.Friend && (
          <div className="w-full">
            <AgreementSplit agreements={counts.agreements} />
          </div>
        )}
      </div>
    </section>
  );
};
