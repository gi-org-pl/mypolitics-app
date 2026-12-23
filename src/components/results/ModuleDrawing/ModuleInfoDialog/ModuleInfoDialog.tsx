import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { LazyScene } from "@/components/results/LazyScene/LazyScene";
import { SceneDialog } from "@/components/results/SceneDialog/SceneDialog";
import { RESULT_MODULE_GLOSSARY_ENTRY } from "@/constants/glossary";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import { useOpeningCount } from "@/utils/module-scene/useOpeningCount";
import { toTrimmedText } from "@/utils/text/toTrimmedText";
import { ModuleExplanation } from "./ModuleExplanation/ModuleExplanation";
import type { ModuleInfoDialogProps } from "./ModuleInfoDialog.types";
import { useModuleScene } from "./utils/useModuleScene";

// The explanation of a module: a scene in which the person's own module can
// be played with and the quiz's author says their words, or - for a module
// without a scene or without values, and when the script could not be loaded -
// an illustration with the texts under it. Beside a scene the explanation of
// the type stays for assistive technology alone. The body is drawn anew every
// time the dialog opens, so what it plays is played once for every opening,
// and it stays while the dialog fades out. Closing the dialog hands the focus
// back to the action that opened it.
export const ModuleInfoDialog = ({
  module,
  isOpen,
  onClose,
}: ModuleInfoDialogProps) => {
  const { t, i18n } = useLingui();
  const descriptionId = useId();
  const openingCount = useOpeningCount(isOpen);
  const { Scene, markFailed } = useModuleScene(module);
  const entry = findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[module.type]);
  const explanation = entry && i18n._(entry.text);
  const description = toTrimmedText(module.description);

  return (
    <SceneDialog
      title={toTrimmedText(module.title) ?? t`Informacje`}
      descriptionId={descriptionId}
      note={description}
      isWide={Boolean(Scene)}
      isOpen={isOpen}
      onClose={onClose}
    >
      {Scene ? (
        <>
          <p id={descriptionId} hidden>
            {explanation}
          </p>
          <LazyScene key={openingCount} onFail={markFailed}>
            <Scene module={module} />
          </LazyScene>
        </>
      ) : (
        <ModuleExplanation
          key={openingCount}
          id={descriptionId}
          type={module.type}
          explanation={explanation}
          description={description}
        />
      )}
    </SceneDialog>
  );
};
