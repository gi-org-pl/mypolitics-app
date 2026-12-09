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
  "warszawski-radar-wyborczy": {
    orientations: {
      PARTY: {
        "Tobiasz Bocheński":
          "Polityk Prawa i Sprawiedliwości, w latach 2019-2023 wojewoda łódzki, następnie wojewoda mazowiecki. W wyborach samorządowych w 2024 roku był kandydatem PiS na prezydenta Warszawy.",
        "Magdalena Biejat":
          "Senatorka związana z partią Razem, wicemarszałkini Senatu. W wyborach samorządowych w 2024 roku kandydowała na prezydenta Warszawy z poparciem komitetu Lewicy.",
        "Przemysław Wipler":
          "Poseł, działacz Konfederacji, wcześniej związany ze środowiskiem KoLiber i partią KORWiN. W 2024 roku kandydował na prezydenta Warszawy z komitetu Konfederacja i Bezpartyjni Samorządowcy.",
        "Janusz Korwin-Mikke":
          "Wieloletni polityk wolnorynkowy i konserwatywny, założyciel partii KORWiN, były poseł i europoseł. W wyborach samorządowych w 2024 roku kandydował na prezydenta Warszawy.",
        "Romuald Starosielec":
          "Publicysta i działacz prawicowy. W wyborach samorządowych w 2024 roku kandydował na prezydenta Warszawy z komitetu Ruch Naprawy Polski.",
      },
    },
  },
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
  "preferencje-muzyczne": {},
  // #789
  "test-meskosci": {},
  // #790
  filozoficzny: {},
};
