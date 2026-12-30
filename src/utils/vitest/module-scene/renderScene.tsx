import type { ReactNode } from "react";

import { SceneDialog } from "@/components/results/SceneDialog/SceneDialog";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

// Draws a scene in its dialog, with the words of the quiz's author.
export const renderScene = (
  scene: ReactNode,
  note?: string,
  onClose: () => void = () => undefined,
) =>
  renderWithI18n(
    <SceneDialog
      title="Scena"
      descriptionId="scene-description"
      note={note}
      isOpen
      onClose={onClose}
    >
      {scene}
    </SceneDialog>,
  );
