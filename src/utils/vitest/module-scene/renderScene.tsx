import { fireEvent, screen } from "@testing-library/react";
import type { ReactNode } from "react";

import { SceneDialog } from "@/components/results/SceneDialog/SceneDialog";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

// Draws a scene in the dialog that keeps what was changed in it, with the
// words of the quiz's author, and presses the way back to the result.
export const renderScene = (
  scene: ReactNode,
  note?: string,
  onClose: () => void = () => undefined,
) => ({
  ...renderWithI18n(
    <SceneDialog
      title="Scena"
      descriptionId="scene-description"
      note={note}
      isOpen
      onClose={onClose}
    >
      {scene}
    </SceneDialog>,
  ),
  goBack: () =>
    fireEvent.click(screen.getByRole("button", { name: "Wróć do wyniku" })),
});
