import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import { EditorDraftProvider } from "@/components/editor/EditorDraftProvider/EditorDraftProvider";
import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import {
  createReadySampleQuiz,
  SAMPLE_AXIS_IDS,
} from "@/utils/quiz-draft/sampleQuiz";

import { AxisDrawer } from "./AxisDrawer";

const SAMPLE = createReadySampleQuiz();

const withDraft = () => {
  const store = createMemoryDraftStore();

  void store.create(SAMPLE);

  return store;
};

// The drawer edits the sample quiz in memory, so every control of a row
// shows its result.
const meta = {
  title: "Editor/AxisDrawer",
  component: AxisDrawer,
  args: { axisIds: [SAMPLE_AXIS_IDS[2]], onClose: fn() },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <GlossaryProvider sampleQuizHref="/">
          <EditorDraftProvider store={withDraft()} draft={SAMPLE}>
            <Story />
          </EditorDraftProvider>
        </GlossaryProvider>
      </MemoryRouter>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AxisDrawer>;

export default meta;

type Story = StoryObj<typeof meta>;

// The axis of a double axis.
export const OneAxis: Story = {};

// The axes of a compass or a set of axes.
export const SeveralAxes: Story = {
  args: { axisIds: [SAMPLE_AXIS_IDS[1], SAMPLE_AXIS_IDS[0]] },
};

// A module that shows no axis yet.
export const NoAxis: Story = { args: { axisIds: [] } };

// A phone: the drawer takes the whole screen.
export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
