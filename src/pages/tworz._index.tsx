import type { MetaArgs } from "react-router";

import { EditorLandingPage } from "@/components/editor-landing/EditorLandingPage/EditorLandingPage";
import { EDITOR_LANDING_GENERAL } from "@/constants/editor-landing";
import { getEditorLandingPageMeta } from "@/utils/editor-landing/getEditorLandingPageMeta";

const PERSONA = EDITOR_LANDING_GENERAL;

export const meta = ({ matches }: MetaArgs) =>
  getEditorLandingPageMeta(PERSONA.head, PERSONA.path, matches);

// The landing page of the quiz editor the general one, for every kind of author.
export default function EditorLandingGeneralPage() {
  return <EditorLandingPage persona={PERSONA} />;
}
