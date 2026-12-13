import type { MetaArgs } from "react-router";

import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_TEACHERS } from "@/constants/editor-landing";
import { getEditorLandingPageMeta } from "@/utils/editor-landing/getEditorLandingPageMeta";

const PERSONA = EDITOR_LANDING_TEACHERS;

export const meta = ({ matches }: MetaArgs) =>
  getEditorLandingPageMeta(PERSONA.head, PERSONA.path, matches);

// The landing page of the quiz editor for teachers.
export default function EditorLandingTeachersPage() {
  return <EditorLandingPage persona={PERSONA} />;
}
