import type { QuizLearnIdentityPieceShape } from "../QuizLearnIdentity.types";

export interface QuizLearnIdentityPieceProps {
  piece: QuizLearnIdentityPieceShape;
  color: string;
  isGathered: boolean; // it has joined the others in the middle
}
