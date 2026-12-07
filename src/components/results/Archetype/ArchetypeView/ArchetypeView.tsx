import { MotionSwap } from "@/components/shared/MotionSwap/MotionSwap";
import type { RankedComparison } from "@/types/results";

import type {
  ArchetypeContent,
  ArchetypeView as OpenView,
} from "../Archetype.types";
import { ArchetypeDescription } from "./ArchetypeDescription/ArchetypeDescription";
import { ArchetypeRanking } from "./ArchetypeRanking/ArchetypeRanking";

interface ArchetypeViewProps {
  openView: OpenView;
  content: ArchetypeContent;
  comparison?: RankedComparison;
  comparisons?: RankedComparison[];
}

export const ArchetypeView = ({
  openView,
  content,
  comparison,
  comparisons,
}: ArchetypeViewProps) => {
  const isRanking = openView === "ranking";
  const description =
    openView === "description"
      ? content.fullDescription
      : content.shortDescription;

  if (!isRanking && description === "") return null;

  // The divider stands in every view: it is kept in place while the view
  // under it changes.
  return (
    <MotionSwap viewKey={openView}>
      <div className="flex flex-col gap-4">
        <hr
          data-motion-id="archetype-divider"
          className="-mx-4 -mb-px border-gi-ash"
        />
        {isRanking ? (
          <ArchetypeRanking
            ranking={content.ranking}
            comparison={comparison}
            comparisons={comparisons}
          />
        ) : (
          <ArchetypeDescription text={description} />
        )}
      </div>
    </MotionSwap>
  );
};
