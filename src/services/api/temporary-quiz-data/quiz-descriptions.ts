import type { QuizBundleDescriptions } from "@/types/quiz-mock";

// TEMPORARY: the descriptions the old quizzes lack or get rewritten (#775) -
// the quiz's own, on its landing page, and those of its orientations by type
// and Polish name - written in Polish, neutral and civic: what a position
// holds, what a party or a candidate is (public-record facts only), what a
// type of person is like. The old site described most orientations by their
// names alone. The bundle generator (`toQuizBundle`) writes them; read only
// by its test. Each quiz has its own entry, filled by its own issue.

export const TEMPORARY_QUIZ_DESCRIPTIONS: Record<
  string,
  QuizBundleDescriptions
> = {
  // #780
  "wyborczy-2023": {},
  // #781
  "warszawski-radar-wyborczy": {},
  // #782
  "eurowyborczy-2024": {},
  // #783
  "polityka-usa": {},
  // #784
  "2137values": {},
  // #785
  "600-pytan": {},
  // #786
  "polskie-lata-90": {},
  // #787
  "kraje-starozytne": {},
  // #788
  "preferencje-muzyczne": {
    quiz: "Sprawdź, jakim typem słuchacza jesteś. Na 6 osiach zobaczysz, czy bliżej Ci do starych przebojów czy nowości, polskiej muzyki czy zagranicznej, radia czy własnych odkryć, a na koniec zdobędziesz cechy swojego gustu muzycznego.",
    orientations: {
      IDEOLOGY: {
        Discopolowiec:
          "Cecha osoby, która lubi disco polo - polski gatunek muzyki tanecznej z prostymi melodiami i tekstami, grany na weselach, festynach i w klubach.",
        "K-Popiara":
          "Cecha osoby, która słucha K-popu - koreańskiej muzyki popularnej, znanej z dopracowanych teledysków, choreografii i zespołów, które mają fanów na całym świecie.",
      },
    },
  },
  // #789
  "test-meskosci": {},
  // #790
  filozoficzny: {},
};
