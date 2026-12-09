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
  "polityka-usa": {
    orientations: {
      PARTY: {
        "Partia Demokratyczna":
          "Jedna z dwóch głównych partii w USA, założona w 1828 roku. Współcześnie liberalna w amerykańskim sensie: popiera rozbudowę publicznej ochrony zdrowia, regulacje rynku i ochronę praw mniejszości.",
        "Partia Republikańska":
          "Jedna z dwóch głównych partii w USA, założona w 1854 roku, zwana też GOP. Współcześnie konserwatywna: popiera niższe podatki, ograniczanie regulacji i tradycyjne wartości.",
      },
      IDEOLOGY: {
        Leseferyzm:
          "Pogląd, że gospodarka działa najlepiej, gdy państwo w nią nie ingeruje: niskie podatki, niewiele regulacji i swoboda zawierania umów. Rolą rządu jest głównie ochrona własności i bezpieczeństwa.",
        Interwencjonizm:
          "Pogląd, że państwo powinno aktywnie wpływać na gospodarkę: regulować rynek, wyżej opodatkowywać najwyższe dochody i finansować programy społeczne, by ograniczać nierówności i skutki kryzysów.",
        Progresywizm:
          "Postawa otwarta na zmiany społeczne i obyczajowe: poszerzanie praw mniejszości, równość płci i reformy instytucji uznanych za przestarzałe. Tradycję traktuje jako coś, co można zmieniać.",
        Tradycjonalizm:
          "Postawa, która ceni ciągłość obyczajów, religii i rodziny w tradycyjnym kształcie. Zmiany społeczne przyjmuje ostrożnie i uważa, że sprawdzone instytucje warto chronić przed szybkimi reformami.",
        Ekologia:
          "Pogląd, że ochrona środowiska i klimatu powinna mieć pierwszeństwo, nawet kosztem wzrostu gospodarczego: ograniczanie emisji, odnawialne źródła energii i surowsze normy dla przemysłu.",
        Industrializm:
          "Pogląd, że rozwój przemysłu, wydobycie surowców i tania energia są podstawą dobrobytu, a wymagania ekologiczne nie powinny hamować gospodarki ani podnosić kosztów życia.",
        DSA: "Demokratyczni Socjaliści Ameryki (Democratic Socialists of America), organizacja socjalistyczna założona w 1982 roku. Opowiada się za powszechną publiczną opieką zdrowotną, silnymi związkami zawodowymi i demokratyczną kontrolą gospodarki.",
        "Libertarian Party":
          "Partia Libertariańska (Libertarian Party), założona w 1971 roku, jedna z największych partii USA spoza dwóch głównych. Opowiada się za minimalnym państwem, wolnym rynkiem i szerokimi swobodami osobistymi.",
        "Green New Deal":
          "Zielony Nowy Ład (Green New Deal), program zgłoszony w Kongresie USA w 2019 roku. Łączy szybkie odejście od paliw kopalnych z inwestycjami publicznymi, nowymi miejscami pracy i ochroną socjalną.",
      },
    },
  },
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
