import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

import { createMessage } from "./createMessage";

// A quiz of the catalogue for a test: a social quiz about society with three
// orientations and every fact, with any field replaced; `name` is the plain
// text of its name.
export const createCatalogueQuiz = ({
  name = "Quiz Tożsamościowy",
  ...entry
}: Partial<Omit<QuizCatalogueEntry, "name">> & {
  name?: string;
} = {}): QuizCatalogueEntry => ({
  slug: "mypolitics",
  name: createMessage(name),
  category: "social",
  tags: ["politics"],
  questionCount: 102,
  minutes: 15,
  takers: 398_053,
  colors: ["#1E88E5", "#E53935", "#43A047"],
  resultKinds: ["identity"],
  orientations: [
    { name: "Zielony postępowiec", color: "#43A047", imageUrl: "/a.svg" },
    { name: "Wolnościowiec", color: "#1E88E5", imageUrl: "/b.svg" },
    { name: "Narodowiec", color: "#E53935", imageUrl: "/c.svg" },
  ],
  ...entry,
});
