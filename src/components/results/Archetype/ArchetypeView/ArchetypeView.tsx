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

  const isEmpty = !isRanking && description === "";

  // The divider stands in every view: it is kept in place while the view
  // under it changes. A summary with no description is an empty view, so
  // the ranking still comes and goes smoothly from it. The view brings its
  // own space above it, so an empty one takes none.
  return (
    <MotionSwap viewKey={isEmpty ? "empty" : openView}>
      {!isEmpty && (
        <div className="flex flex-col gap-4 pt-4">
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
      )}
    </MotionSwap>
  );
};
