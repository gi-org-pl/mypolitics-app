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
  "eurowyborczy-2024": {
    orientations: {
      PARTY: {
        "Prawo i Sprawiedliwość":
          "Komitet partii Prawo i Sprawiedliwość, kierowanej przez Jarosława Kaczyńskiego, o orientacji narodowo-konserwatywnej. W Parlamencie Europejskim jej posłowie należą do frakcji Europejskich Konserwatystów i Reformatorów.",
        "Koalicja Obywatelska":
          "Komitet kierowany przez Platformę Obywatelską Donalda Tuska, wraz z Nowoczesną, Inicjatywą Polską i Zielonymi. Ugrupowanie centrowe i proeuropejskie, związane z Europejską Partią Ludową.",
        Konfederacja:
          "Komitet Konfederacja Wolność i Niepodległość, tworzony przez Nową Nadzieję i Ruch Narodowy. Łączy wolnorynkowe poglądy gospodarcze z konserwatyzmem społecznym i krytyczną oceną pogłębiania integracji europejskiej.",
        Lewica:
          "Komitet Lewicy, którego głównym ugrupowaniem jest Nowa Lewica. W polityce europejskiej akcentuje sprawy socjalne, prawa pracownicze i ochronę klimatu.",
        "Trzecia Droga":
          "Koalicja Polski 2050 Szymona Hołowni i Polskiego Stronnictwa Ludowego, ugrupowań o profilu centrowym. Wystartowała też w wyborach parlamentarnych w 2023 roku.",
        PolExit:
          "Partia zwolenników wyjścia Polski z Unii Europejskiej, założona w 2019 roku, kierowana przez Stanisława Żółtka. Głównym postulatem jest opuszczenie Unii i odzyskanie pełnej suwerenności.",
        "Bezpartyjni Samorządowcy":
          "Ruch samorządowców i lokalnych działaczy, który wyrósł z Dolnego Śląska. Odwołuje się do doświadczenia samorządowego i stawia na swobodę przedsiębiorczości.",
      },
      IDEOLOGY: {
        "Pro-Euro":
          "Postawa przychylna Unii Europejskiej: uważa członkostwo Polski za korzystne i popiera wspólne europejskie rozwiązania w polityce, gospodarce i bezpieczeństwie.",
        "Anty-Euro":
          "Postawa krytyczna wobec Unii Europejskiej: uważa, że członkostwo przynosi Polsce więcej kosztów niż korzyści, i sprzeciwia się wspólnym europejskim rozwiązaniom.",
        Federalizm:
          "Pogląd, że Unia Europejska powinna zmierzać w stronę federacji: z silniejszymi wspólnymi instytucjami, większą rolą Parlamentu Europejskiego i decyzjami podejmowanymi wspólnie.",
        Paneuropeizm:
          "Idea jedności Europy ponad podziałami narodowymi: wspólnej tożsamości, współpracy i solidarności państw europejskich, z Unią jako jej najważniejszym wyrazem.",
        Eurosceptycyzm:
          "Pogląd, że integracja europejska zaszła za daleko: państwa powinny odzyskać kompetencje przekazane Unii, a decyzje podejmować przede wszystkim na poziomie narodowym.",
      },
    },
  },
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
