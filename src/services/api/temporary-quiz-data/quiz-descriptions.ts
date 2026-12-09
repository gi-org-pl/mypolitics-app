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
  "test-meskosci": {},
  // #790
  filozoficzny: {
    orientations: {
      IDEOLOGY: {
        Materializm:
          "Stanowisko filozoficzne, według którego rzeczywistość składa się z materii i jej oddziaływań. Świadomość i życie psychiczne wyjaśnia się procesami fizycznymi, a zjawiska nadprzyrodzone uznaje się za niepotwierdzone.",
        Spirytyzm:
          "Stanowisko, że obok świata materialnego istnieje duchowy wymiar rzeczywistości, który ma samodzielne znaczenie. Dusza lub duch są czymś więcej niż funkcją ciała i pozostają kluczem do rozumienia człowieka i świata.",
        Egoizm:
          "Pogląd etyczny, według którego człowiek kieruje się lub powinien kierować się własnym interesem. Troskę o siebie uznaje się za naturalną podstawę działania, a pomoc innym za wtórną wobec własnych celów.",
        Altruizm:
          "Pogląd etyczny, że należy działać dla dobra innych, także kosztem własnych korzyści. Uznaje troskę o drugiego człowieka i gotowość do poświęcenia za podstawę moralnego życia.",
        Idealizm:
          "Stanowisko, które przyznaje pierwszeństwo ideom, zasadom i wartościom nad doraźnymi korzyściami. W filozofii oznacza także pogląd, że umysł i idee kształtują rzeczywistość, a w etyce dążenie do wzniosłych celów.",
        Pragmatyzm:
          "Kierunek filozoficzny, który ocenia poglądy i działania przez ich praktyczne skutki. Prawdziwe lub wartościowe jest to, co sprawdza się w życiu i pozwala skutecznie rozwiązywać problemy.",
        Hedonizm:
          "Pogląd, że przyjemność i unikanie cierpienia są głównym dobrem i celem życia. Dobre życie polega na korzystaniu z doznań, radości i satysfakcji, w sposób, który nie przysparza większych przykrości.",
        Ascetyzm:
          "Postawa, która za drogę do doskonałości uznaje samodyscyplinę i ograniczanie przyjemności, wygód i dóbr materialnych. Wyrzeczenia mają wzmacniać charakter i uwalniać od uzależnienia od rzeczy i pragnień.",
        Nihilizm:
          "Pogląd, że świat nie ma wewnętrznego sensu, a wartości i normy moralne nie mają obiektywnych podstaw. Z tego powodu nic nie jest z natury dobre ani złe, a sens życia człowiek może nadawać sobie sam.",
        Moralizm:
          "Pogląd, że istnieją obowiązujące zasady dobra i zła, które powinny kierować postępowaniem człowieka i życiem wspólnoty. Moralność traktuje się jako rzecz poważną, wiążącą i wymagającą stałego wysiłku.",
        Racjonalizm:
          "Stanowisko, że rozum i logiczne rozumowanie są najpewniejszym źródłem wiedzy i podstawą decyzji. Ufa argumentom i dowodom bardziej niż emocjom, intuicji czy tradycji.",
        Romantyzm:
          "Nurt, który wysoko ceni uczucia, wyobraźnię, intuicję i indywidualne przeżycie. Uznaje, że rozum nie wyczerpuje poznania, a ważne prawdy o człowieku i świecie odsłaniają emocje, natura i sztuka.",
        Sceptycyzm:
          "Postawa, która wątpi w możliwość pewnego poznania i wymaga uzasadnienia dla twierdzeń. Przyjmuje wnioski ostrożnie, zawiesza sąd, gdy brak przekonujących dowodów, i dopuszcza błąd własnych przekonań.",
        Absolutyzm:
          "Pogląd, że istnieją prawdy, zasady lub wartości obowiązujące zawsze i wszędzie, niezależnie od okoliczności czy opinii. Odrzuca relatywizowanie ich do kultury, epoki lub indywidualnego punktu widzenia.",
      },
    },
  },
};
