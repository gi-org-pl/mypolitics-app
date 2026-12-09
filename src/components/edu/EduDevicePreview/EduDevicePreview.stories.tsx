import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";

import { EduDevicePreview } from "./EduDevicePreview";

const meta = {
  title: "Edu/EduDevicePreview",
  component: EduDevicePreview,
  args: {
    label: "Pytanie z wyjaśnieniem tematu",
    children: (
      <>
        <SurveyQuestion question="Samorząd gminy powinien pytać młodych o zdanie." />
        <SurveyAnswer type="agree" title="Zgadzam się" />
        <SurveyAnswer type="disagree" title="Nie zgadzam się" />
      </>
    ),
  },
} satisfies Meta<typeof EduDevicePreview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
