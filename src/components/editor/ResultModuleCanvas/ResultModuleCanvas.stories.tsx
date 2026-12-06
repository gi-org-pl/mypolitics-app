import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import type { Survey } from "@/types/survey";

import { ResultModuleCanvas } from "./ResultModuleCanvas";
import {
  CANVAS_ISSUES_MISSING_AXES,
  CANVAS_SURVEY,
  CANVAS_SURVEY_HEADER_ONLY,
  CANVAS_SURVEY_MISSING_AXES,
} from "./ResultModuleCanvas.fixtures";

// The modules in a new order, numbered again from 0.
const reorder = (survey: Survey, ids: readonly string[]): Survey => ({
  ...survey,
  resultModules: survey.resultModules.map((module) => ({
    ...module,
    position: ids.indexOf(module.id),
  })),
});

const meta = {
  title: "Editor/ResultModuleCanvas",
  component: ResultModuleCanvas,
  args: {
    survey: CANVAS_SURVEY,
    issues: [],
    onSelect: fn(),
    onReorder: fn(),
    onTitleChange: fn(),
    onAdd: fn(),
  },
  // The story keeps the modules and the selection, so a move, a title and
  // the gear show their result; a drag ends in the editor's drop handler.
  render: function Render(args) {
    const [survey, setSurvey] = useState(args.survey);
    const [selected, setSelected] = useState(args.selectedModuleId);
    const ordered = [...survey.resultModules]
      .sort((a, b) => a.position - b.position)
      .map(({ id }) => id);

    return (
      <EditorDragAndDrop
        onDrop={(action) => {
          if (action.type !== "reorder") return;

          const next = ordered.filter((id) => id !== action.activeId);

          next.splice(ordered.indexOf(action.overId), 0, action.activeId);
          setSurvey((current) => reorder(current, next));
        }}
      >
        <ResultModuleCanvas
          {...args}
          survey={survey}
          selectedModuleId={selected}
          onSelect={(id) => {
            setSelected(id);
            args.onSelect(id);
          }}
          onReorder={(ids) => {
            setSurvey((current) => reorder(current, ids));
            args.onReorder(ids);
          }}
          onTitleChange={(id, title) => {
            setSurvey((current) => ({
              ...current,
              resultModules: current.resultModules.map((module) =>
                module.id === id
                  ? { ...module, copies: { ...module.copies, title } }
                  : module,
              ),
            }));
            args.onTitleChange(id, title);
          }}
        />
      </EditorDragAndDrop>
    );
  },
} satisfies Meta<typeof ResultModuleCanvas>;

export default meta;

type Story = StoryObj<typeof meta>;

// Every type of module, drawn with the made-up taker's result.
export const Full: Story = {};

// The ranking's settings are open.
export const Selected: Story = {
  args: {
    selectedModuleId: CANVAS_SURVEY.resultModules.find(
      ({ type }) => type === "horizontal_bar",
    )?.id,
  },
};

// The axis set points at no axis, and "Do uzupełnienia" lists it.
export const MissingAxes: Story = {
  args: {
    survey: CANVAS_SURVEY_MISSING_AXES,
    issues: CANVAS_ISSUES_MISSING_AXES,
  },
};

// Only the header: what to add, and on a phone the button that adds it.
export const Empty: Story = { args: { survey: CANVAS_SURVEY_HEADER_ONLY } };

export const NoModules: Story = {
  args: { survey: { ...CANVAS_SURVEY, resultModules: [] } },
};
