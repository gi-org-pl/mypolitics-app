import type { OrientationChoice } from "@/types/comparison";
import { createOrientation } from "@/utils/vitest/createOrientation";

const choice = (
  id: string,
  name: string,
  score: number,
  type: "ideology" | "party" = "ideology",
): OrientationChoice => ({
  orientation: createOrientation(id, name, { type, color: "#9b59b6" }),
  score,
  coverage: { answered: 10, total: 10, share: 1 },
});

// Ideologies of a quiz, and a party, each with the agreement it would give.
export const choices: OrientationChoice[] = [
  choice("liberal", "Liberał", 51),
  choice("socialist", "Socjalista", 44),
  choice("green", "Zielony", 70),
  choice("conservative", "Konserwatysta", 30),
  choice("anarchist", "Anarchista", 62),
  choice("party", "Partia", 90, "party"),
];
