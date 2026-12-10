import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_GENERAL } from "@/constants/editor-landing";

// A landing page of the editor (design prototype; the head is a placeholder).
export const meta = () => [{ title: "Stwórz quiz | myPolitics" }];

export default function EditorLandingGeneralPage() {
  return <EditorLandingPage persona={EDITOR_LANDING_GENERAL} />;
}
