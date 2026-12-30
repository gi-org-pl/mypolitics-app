import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOME_EDITOR_EXAMPLES } from "@/constants/home-editor-examples";
import type { HomeEditorExampleId } from "@/types/home-editor-example";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ExampleStage } from "./ExampleStage";

const renderStage = (id: HomeEditorExampleId) => {
  const { stage, orientations } = HOME_EDITOR_EXAMPLES[id];

  renderWithI18n(
    <ExampleStage
      stage={stage}
      orientations={orientations.map((orientation) =>
        createOrientation(orientation.id, orientation.id),
      )}
      hasResults
    />,
  );
};

describe("<ExampleStage />", () => {
  it.each([
    { id: "commune", text: "Tempo zmian" },
    { id: "class", text: "wokulski" },
    { id: "team", text: "86%" },
    { id: "friends", text: "plaza" },
  ] as const)("draws the kind of result of $id", ({ id, text }) => {
    renderStage(id);

    expect(screen.getByText(text)).toBeInTheDocument();
  });
});
