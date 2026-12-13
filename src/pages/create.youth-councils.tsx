import type { MetaArgs } from "react-router";

import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_YOUTH_COUNCILS } from "@/constants/editor-landing";
import { getEditorLandingPageMeta } from "@/utils/editor-landing/getEditorLandingPageMeta";

const PERSONA = EDITOR_LANDING_YOUTH_COUNCILS;

export const meta = ({ matches }: MetaArgs) =>
  getEditorLandingPageMeta(PERSONA.head, PERSONA.path, matches);

// The landing page of the quiz editor for youth councils.
export default function EditorLandingYouthCouncilsPage() {
  return <EditorLandingPage persona={PERSONA} />;
}
