import type { MessageDescriptor } from "@lingui/core";

import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { AvatarConfig } from "@/types/avatar";
import type { NolanQuadrantKey } from "@/types/results";

// The groups the editor's section of the home page shows an example quiz for.
export type HomeEditorExampleId = "commune" | "class" | "team" | "friends";

// How a person looks, before the quiz gives them a colour and a symbol.
export type HomeEditorFigure = Pick<
  AvatarConfig,
  "preset" | "parts" | "colors"
>;

// An orientation of an example quiz: its icon, and a drawn figure where the
// orientation is a character.
export interface HomeEditorOrientation {
  id: string;
  name: MessageDescriptor;
  color: string;
  icon: OrientationIconId;
  figure?: AvatarConfig;
}

// One person of the group: the orientation their answers point to and the
// place the result puts them at, as shares of the width and height of the
// result from the top left.
export interface HomeEditorPerson {
  figure: HomeEditorFigure;
  orientationId: string;
  left: number;
  top: number;
}

// The result the group is shown in, by the kind of its module. Orientations
// are named by their ids.
export type HomeEditorStage =
  | {
      kind: "compass";
      horizontalName: MessageDescriptor;
      verticalName: MessageDescriptor;
      quadrants: Record<NolanQuadrantKey, string>;
    }
  | { kind: "characters" }
  | { kind: "ranking"; values: Record<string, number> } // the highest value anybody in the group got, 0-100
  | { kind: "axis"; startId: string; endId: string };

export interface HomeEditorExample {
  id: HomeEditorExampleId;
  slug: string; // seeds the picture behind the title
  title: MessageDescriptor;
  description: MessageDescriptor; // the whole story in a sentence or two, for assistive technology
  orientations: readonly HomeEditorOrientation[];
  people: readonly HomeEditorPerson[];
  stage: HomeEditorStage;
}
