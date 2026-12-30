import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { Orientation } from "@/types/orientation";

export interface PlayedTrait {
  orientation: Orientation;
  isEarned: boolean;
}

// The trait a scene is about: the first one the person has, or the first of
// the quiz.
export const getPlayedTrait = ({
  traits,
  earnedIds,
}: Pick<ResolvedModuleOf<"traits">, "traits" | "earnedIds">): PlayedTrait => {
  const earned = traits.find(({ id }) => earnedIds?.includes(id));

  return { orientation: earned ?? traits[0], isEarned: Boolean(earned) };
};
