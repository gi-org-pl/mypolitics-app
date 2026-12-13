import type { MetaArgs } from "react-router";

import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_CREATORS } from "@/constants/editor-landing";
import { getEditorLandingPageMeta } from "@/utils/editor-landing/getEditorLandingPageMeta";

const PERSONA = EDITOR_LANDING_CREATORS;

export const meta = ({ matches }: MetaArgs) =>
  getEditorLandingPageMeta(PERSONA.head, PERSONA.path, matches);

// The landing page of the quiz editor for individual creators.
export default function EditorLandingCreatorsPage() {
  return <EditorLandingPage persona={PERSONA} />;
}
