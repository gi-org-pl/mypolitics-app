import type { Ref } from "react";

import type { IllustrationOrientations } from "../HomeEditorIllustration.types";

export interface EditorIllustrationPoolProps {
  orientations: IllustrationOrientations;
  isFirstLifted: boolean; // the first pill is in the air: its trace stays here
  firstRef: Ref<HTMLDivElement>; // the place of the first pill, where its way starts
}
