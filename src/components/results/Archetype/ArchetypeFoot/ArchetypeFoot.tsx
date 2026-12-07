import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";

import alignLeftIcon from "@/assets/icons/align-left.svg";
import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { TURN_CLASS_NAME } from "@/constants/motion";
import type {
  ArchetypeContent,
  ArchetypeOpenableView,
  ArchetypeView,
} from "../Archetype.types";
import { ArchetypeControl } from "./ArchetypeControl/ArchetypeControl";
import { ArchetypeRankingPreview } from "./ArchetypeRankingPreview/ArchetypeRankingPreview";

interface ArchetypeFootProps {
  openView: ArchetypeView;
  content: ArchetypeContent;
  onToggle: (view: ArchetypeOpenableView) => void;
  ref?: Ref<HTMLDivElement>;
}

export const ArchetypeFoot = ({
  openView,
  content,
  onToggle,
  ref,
}: ArchetypeFootProps) => {
  const { t } = useLingui();
  const { hasDescription, hasRanking, ranking } = content;
  const isRankingOpen = openView === "ranking";

  if (!hasDescription && !hasRanking) return null;

  return (
    <div
      ref={ref}
      data-testid="archetype-foot"
      className="-mx-4 mt-4 -mb-4 flex border-t border-gi-ash"
    >
      {hasDescription && (
        <ArchetypeControl
          label={t`Pełny opis`}
          isOpen={openView === "description"}
          onClick={() => onToggle("description")}
        >
          <img src={alignLeftIcon} alt="" />
        </ArchetypeControl>
      )}
      {hasRanking && (
        <ArchetypeControl
          label={t`Ranking`}
          isOpen={isRankingOpen}
          hasDivider={hasDescription}
          onClick={() => onToggle("ranking")}
        >
          <ArchetypeRankingPreview ranking={ranking} />
          <img
            src={chevronDownIcon}
            alt=""
            className={`${TURN_CLASS_NAME} ${isRankingOpen ? "rotate-180" : ""}`}
          />
        </ArchetypeControl>
      )}
    </div>
  );
};
