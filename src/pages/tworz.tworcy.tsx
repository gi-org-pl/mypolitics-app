import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_CREATORS } from "@/constants/editor-landing";

// A landing page of the editor (design prototype; the head is a placeholder).
export const meta = () => [{ title: "Quiz dla twórców | myPolitics" }];

export default function EditorLandingCreatorsPage() {
  return <EditorLandingPage persona={EDITOR_LANDING_CREATORS} />;
}
