import { EditorNotice } from "@/components/editor/EditorNotice/EditorNotice";
import { ModuleSettingsButton } from "@/components/editor/ModuleSettingsButton/ModuleSettingsButton";
import { ModuleDrawing } from "@/components/results/ModuleDrawing/ModuleDrawing";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { ModuleFrameContext } from "@/utils/result-modules/moduleFrameContext";
import type { CanvasModuleProps } from "./CanvasModule.types";
import { ModuleHandle } from "./ModuleHandle/ModuleHandle";
import { ModuleTitleField } from "./ModuleTitleField/ModuleTitleField";

// One module of the canvas, drawn by the result screen's own component with
// the sample result, inside the editor's frame: the grip, the title typed in
// place where the type has one, the gear, and what it is missing. A module
// that points at nothing yet is the same card with its type as the title
// and what it lacks as its body.
export const CanvasModule = ({
  item,
  isSelected,
  controls,
  onSelect,
  onTitleChange,
}: CanvasModuleProps) => {
  const { module, resolved, description, hasIssue } = item;
  const { typeName, name } = description;

  return (
    <div
      ref={controls.setNodeRef}
      style={controls.style}
      role="group"
      aria-label={name}
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: module.id }}
      className={`min-w-0 ${controls.isDragging ? "opacity-40" : ""}`}
    >
      <ModuleFrameContext
        value={{
          handle: (
            <ModuleHandle name={name} handleProps={controls.handleProps} />
          ),
          title: description.hasTitleField ? (
            <ModuleTitleField
              title={module.copies.title ?? ""}
              placeholder={typeName}
              onChange={onTitleChange}
            />
          ) : undefined,
          actions: (
            <ModuleSettingsButton
              name={name}
              isSelected={isSelected}
              onClick={onSelect}
            />
          ),
          notice: hasIssue && <EditorNotice>{description.notice}</EditorNotice>,
          isSelected,
        }}
      >
        {resolved ? (
          <ErrorBoundary>
            <ModuleDrawing module={resolved} />
          </ErrorBoundary>
        ) : (
          <ModuleWrapper title={typeName}>
            <p className="text-base leading-5 text-gi-primary/50">
              {description.emptyText}
            </p>
          </ModuleWrapper>
        )}
      </ModuleFrameContext>
    </div>
  );
};
