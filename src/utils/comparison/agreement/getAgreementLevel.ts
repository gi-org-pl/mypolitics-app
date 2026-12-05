import { AGREEMENT_LEVEL_FLOORS } from "@/constants/comparison";
import { AgreementLevel } from "@/types/comparison";

// The step of the matrix of pairs a score is on: the first step, from the
// clear agreement down, whose lowest score the score reaches.
export const getAgreementLevel = (score: number): AgreementLevel =>
  AGREEMENT_LEVEL_FLOORS.find(([, floor]) => score >= floor)?.[0] ??
  AgreementLevel.StrongDifference;
