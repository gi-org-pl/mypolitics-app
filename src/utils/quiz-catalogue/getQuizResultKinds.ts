import type { QuizOrientation } from "@/types/orientation";
import type { QuizResultKind } from "@/types/quiz-catalogue";

const KIND_BY_TYPE: Partial<Record<QuizOrientation["type"], QuizResultKind>> = {
  identity: "identity",
  ideology: "ideology",
  party: "party",
  person: "candidate",
};

// The kinds of result a quiz gives, from the types of its orientations that
// a person can be matched with: each kind once, in a fixed order.
export const getQuizResultKinds = (
  orientations: readonly QuizOrientation[],
): QuizResultKind[] => {
  const kinds = new Set(
    orientations
      .filter(({ isHidden }) => isHidden !== true)
      .map(({ type }) => KIND_BY_TYPE[type]),
  );

  return (["identity", "ideology", "party", "candidate"] as const).filter(
    (kind) => kinds.has(kind),
  );
};
