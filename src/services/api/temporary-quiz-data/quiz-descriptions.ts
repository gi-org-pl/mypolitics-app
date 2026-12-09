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
  "kraje-starozytne": {
    orientations: {
      IDEOLOGY: {
        "Rozwój Militarny":
          "Postawa, według której siła państwa zależy przede wszystkim od armii. Wojsko, jego wyszkolenie i uzbrojenie stawia się wyżej niż handel i gospodarkę.",
        "Pro-Rzymskość":
          "Sympatia dla Rzymu - republiki, a potem imperium, które z miasta w Italii rozrosło się na cały basen Morza Śródziemnego. Jego największym rywalem w okresie republiki była Kartagina.",
      },
    },
  },
  // #788
  "preferencje-muzyczne": {},
  // #789
  "test-meskosci": {},
  // #790
  filozoficzny: {},
};
