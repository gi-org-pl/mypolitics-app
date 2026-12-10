import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_YOUTH_COUNCILS } from "@/constants/editor-landing";

// A landing page of the editor (design prototype; the head is a placeholder).
export const meta = () => [
  { title: "Quiz dla rad młodzieżowych | myPolitics" },
];

export default function EditorLandingYouthCouncilsPage() {
  return <EditorLandingPage persona={EDITOR_LANDING_YOUTH_COUNCILS} />;
}
