import { EditorNotice } from "@/components/editor/EditorNotice/EditorNotice";
import { ModuleSettingsButton } from "@/components/editor/ModuleSettingsButton/ModuleSettingsButton";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import type { CanvasHeaderProps } from "./CanvasHeader.types";

// The header of the result on top of the canvas: the result screen's header
// as the sample result fills it, without its tabs, and the gear at its end.
// It always comes first, so it has no grip. It is outlined while its
// settings are open.
export const CanvasHeader = ({
  moduleId,
  resolved,
  name,
  notice,
  isSelected,
  onSelect,
}: CanvasHeaderProps) => (
  <div
    role="group"
    aria-label={name}
    {...{ [EDITOR_ENTITY_ATTRIBUTE]: moduleId }}
    className={`flex w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-gi-ash ring-inset ${isSelected ? "ring-2 ring-gi-primary" : ""}`}
  >
    <div className="flex items-center gap-2 pe-4">
      <div className="min-w-0 flex-1">
        <ResultsHeader
          orientation={resolved?.orientation}
          confidence={resolved?.confidence}
          linkLabel={resolved?.linkLabel}
          lowMatch={resolved?.lowMatch}
          lowMatchLabel={resolved?.lowMatchLabel}
        />
      </div>
      <ModuleSettingsButton
        name={name}
        isSelected={isSelected}
        isOnTint
        onClick={onSelect}
      />
    </div>
    {notice && <EditorNotice>{notice}</EditorNotice>}
  </div>
);
