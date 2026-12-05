import { useLingui } from "@lingui/react/macro";

import { ComparisonMode } from "@/types/comparison";
import { toDrawnTaker } from "@/utils/comparison/people/toDrawnTaker";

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
// score; a group gets its friends by name, to rename them or take them out.
// The result of the page is the viewer, "you" - or, in a link opened by
// someone who is not in it, the person of the link it belongs to. It is a
// container: the actions stand beside the text once there is room for both,
// and under everything else while it is narrow.
export const ComparisonSummary = ({
  mode,
  others,
  taker: linkedTaker,
  score,
  counts,
  isLinkCopied,
  onAdd,
  onRename,
  onRemove,
  onSaveLink,
  onEnd,
  endLabel,
}: ComparisonSummaryProps) => {
  const { t } = useLingui();
  const taker = toDrawnTaker(t`Ty`, linkedTaker);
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
          <SummaryNames taker={taker} others={others} onRename={onRename} />
          <SummaryScore
            mode={mode}
            score={score}
            counts={counts}
            isViewerIn={linkedTaker === undefined}
          />
        </div>
        <div className="order-last w-full @2xl:order-none @2xl:w-auto">
          <SummaryActions
            isLinkCopied={isLinkCopied}
            onSaveLink={onSaveLink}
            onEnd={onEnd}
            endLabel={endLabel}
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
