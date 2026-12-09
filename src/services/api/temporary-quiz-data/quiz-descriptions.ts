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
  "preferencje-muzyczne": {},
  // #789
  "test-meskosci": {
    orientations: {
      IDEOLOGY: {
        Czystość:
          "Biegun, na którym seks jest sprawą zarezerwowaną dla stałego związku, a obyczajowa powściągliwość - wartością. Im bliżej niego, tym bardziej purytańskie są Twoje odpowiedzi.",
        Incel:
          "Cecha osoby, która pozostaje w celibacie wbrew własnej woli i ma poczucie, że kobiety ją odrzucają. Często wiąże się z poczuciem krzywdy i samotności.",
        "Pogarda dla kobiet":
          "Biegun, na którym kobiety traktuje się z lekceważeniem i z góry odmawia się im szacunku. Im bliżej niego, tym więcej takich przekonań w Twoich odpowiedziach.",
        "Szacunek dla kobiet":
          "Biegun, na którym kobiety traktuje się jak równych partnerów, z szacunkiem dla ich zdania i granic. Im bliżej niego, tym więcej takich przekonań w Twoich odpowiedziach.",
        Męskość:
          "Biegun cech tradycyjnie uznawanych za męskie: siły, odwagi, zdecydowania i brania odpowiedzialności. Im bliżej niego, tym więcej takich cech w Twoich odpowiedziach.",
        Zniewieścienie:
          "Biegun cech, które w tradycyjnym rozumieniu męskości uchodzą za mało męskie, takich jak delikatność i unikanie rywalizacji. Im bliżej niego, tym więcej takich cech w Twoich odpowiedziach.",
        Pacyfista:
          "Cecha osoby, która unika przemocy i starć siłowych, a konflikty woli rozwiązywać rozmową lub po prostu je omijać.",
      },
      PARTY: {
        Simp: "Typ mężczyzny, który zabiega o uwagę kobiety za wszelką cenę: dużo daje, mało oczekuje w zamian i często stawia jej potrzeby ponad własne.",
        Mizogin:
          "Typ mężczyzny, który odnosi się do kobiet z niechęcią i lekceważeniem, uważa je za gorsze od mężczyzn i nie traktuje ich jak równych partnerów.",
        Galant:
          "Typ dżentelmena w dawnym stylu: uprzejmy, szarmancki i elegancki, okazuje kobietom szacunek przez gesty i dobre maniery.",
        Dres: "Typ mężczyzny z ulicy i siłowni: stawia na siłę, pewność siebie i lojalność wobec swoich, a konflikty bywa skłonny rozwiązywać po swojemu.",
        Spermiarz:
          "Typ uwodziciela, dla którego flirt i przygody są ważną częścią życia. Pewny siebie w kontaktach z kobietami, ceni swobodę bardziej niż stały związek.",
        Luzak:
          "Typ mężczyzny, który podchodzi do życia ze spokojem i dystansem: nie musi niczego udowadniać, nie przejmuje się drobiazgami i dobrze czuje się we własnej skórze.",
      },
    },
  },
  // #790
  filozoficzny: {},
};
