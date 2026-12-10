import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_ORGANISATIONS } from "@/constants/editor-landing";

// A landing page of the editor (design prototype; the head is a placeholder).
export const meta = () => [{ title: "Quiz dla organizacji | myPolitics" }];

export default function EditorLandingOrganisationsPage() {
  return <EditorLandingPage persona={EDITOR_LANDING_ORGANISATIONS} />;
}
