import type { OrientationAvatarSize } from "@/components/shared/OrientationAvatar/OrientationAvatar.types";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

export interface QuizOrientationRowAvatarProps {
  orientation: QuizCatalogueOrientation;
  size: OrientationAvatarSize;
}
