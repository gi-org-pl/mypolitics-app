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
  "polskie-lata-90": {
    orientations: {
      IDEOLOGY: {
        Socjalizm:
          "Idea, że kluczowe zasoby gospodarcze powinny służyć ogółowi, a nie prywatnym właścicielom. W Polsce lat 90. była odniesieniem dla lewicy i związków zawodowych, szczególnie w sporach o prywatyzację i ochronę socjalną.",
        Leseferyzm:
          "Pogląd, że gospodarka najlepiej działa, gdy państwo ogranicza swoją rolę do minimum. W Polsce lat 90. odpowiadał zwolennikom szybkiego uwolnienia cen, prywatyzacji i niskich podatków po okresie gospodarki centralnie planowanej.",
        Regulacjonizm:
          "Pogląd, że państwo powinno aktywnie kształtować rynek przez przepisy, nadzór i interwencje. W Polsce lat 90. dotyczył sporów o tempo transformacji, ochronę branż i miejsc pracy oraz kontrolę nad prywatyzacją.",
        Anarchizm:
          "Pogląd, że społeczeństwo może i powinno funkcjonować bez państwa i przymusowej hierarchii, na zasadzie dobrowolnej współpracy. W Polsce lat 90. miał niewielu zwolenników, głównie w środowiskach alternatywnych.",
        Autorytaryzm:
          "Pogląd, że silna władza, której nie ogranicza opozycja ani wolne wybory, zapewnia porządek i skuteczność. W Polsce lat 90. pozostawał w cieniu doświadczeń z okresu PRL i pierwszych lat odbudowy demokracji.",
        Pacyfizm:
          "Pogląd, że wojna i przemoc zbrojna są niedopuszczalne, a spory powinno się rozwiązywać środkami pokojowymi. W Polsce lat 90. pojawiał się w debatach o armii, poborze i wejściu do NATO.",
        Kapitalizm:
          "System gospodarczy oparty na własności prywatnej i wolnym rynku. W Polsce lat 90. oznaczał przejście od gospodarki centralnie planowanej do rynkowej, z prywatyzacją przedsiębiorstw państwowych i powstaniem sektora prywatnego.",
        Militaryzm:
          "Pogląd, że silna armia i gotowość do użycia siły są podstawą bezpieczeństwa państwa. W Polsce lat 90. przejawiał się w poparciu dla wysokich wydatków na obronność, poboru i szybkiego członkostwa w NATO.",
        Progresywizm:
          "Pogląd, że społeczeństwo powinno się zmieniać przez reformy i rozszerzanie praw. W Polsce lat 90. dotyczył m.in. rozdziału Kościoła od państwa, praw kobiet i mniejszości oraz modernizacji obyczajów.",
        Tradycjonalizm:
          "Pogląd, że wartości i instytucje sprawdzone przez pokolenia, takie jak rodzina, religia i tradycja narodowa, należy zachowywać. W Polsce lat 90. wiązał się z rosnącą rolą Kościoła katolickiego w życiu publicznym.",
        Nacjonalizm:
          "Ideologia stawiająca naród i jego interesy na pierwszym miejscu. W Polsce lat 90. wyrażała się w nacisku na suwerenność, tożsamość narodową i ostrożność wobec integracji z zachodnimi strukturami.",
        Kosmopolityzm:
          "Pogląd, że przynależność narodowa jest drugorzędna wobec wspólnoty ludzkiej. W Polsce lat 90. odpowiadał otwartości na świat, integracji z Europą i przyjmowaniu wzorców z innych krajów.",
        Demokracja:
          "Ustrój, w którym władza pochodzi od obywateli, wyłaniana jest w wolnych wyborach i podlega kontroli. W Polsce lat 90. oznaczała budowę nowego ładu po 1989 roku: wolnych wyborów, pluralizmu partii i niezależnych mediów.",
        "Plan Balcerowicza":
          "Program gospodarczy z przełomu 1989 i 1990 roku, wprowadzony pod kierunkiem Leszka Balcerowicza, zwany też terapią szokową. Obejmował uwolnienie cen, stabilizację waluty i ograniczenie dotacji, otwierając drogę do gospodarki rynkowej.",
        "Pro-Zachód":
          "Kierunek polityki zagranicznej, który dąży do związania Polski z Zachodem: członkostwa w NATO i Unii Europejskiej oraz współpracy gospodarczej i obronnej. W latach 90. stał się głównym kierunkiem polityki państwa.",
        "Pro - Wschód":
          "Kierunek polityki zagranicznej, który zakłada utrzymanie bliskich relacji z Rosją i innymi państwami dawnego bloku wschodniego. W latach 90. jego zwolennicy wskazywali na więzi gospodarcze i obawy przed izolacją Polski.",
        Globalizm:
          "Podejście, według którego problemy gospodarcze i polityczne wymagają współpracy ponad granicami. W Polsce lat 90. wiązało się z otwarciem na handel zagraniczny, inwestycje i organizacje międzynarodowe.",
        "Pro Gun":
          "Stanowisko popierające szerszy dostęp obywateli do broni palnej, na przykład do celów samoobrony czy sportu. W Polsce lat 90. była to kwestia dyskutowana na marginesie, wobec restrykcyjnego prawa o broni.",
        "Pro-Choice":
          "Stanowisko, że decyzję o przerwaniu ciąży powinna podejmować sama kobieta. W Polsce lat 90. spór o to wyłonił się wraz z ustawą z 1993 roku, która mocno ograniczyła dostęp do aborcji.",
      },
      PARTY: {
        "Unia Pracy":
          "Partia lewicowa założona w 1992 roku, wywodząca się z kręgów opozycji solidarnościowej. Opierała się na idei socjaldemokratycznej, stawiając na ochronę pracowników i sprawiedliwość społeczną.",
        "Unia Polityki Realnej":
          "Partia o orientacji konserwatywno-liberalnej, założona w 1987 roku, jedna z pierwszych o takim profilu w Polsce. Postulowała wolny rynek, niskie podatki i ograniczenie roli państwa.",
        "Unia Demokratyczna":
          "Partia powstała w 1991 roku z Ruchu Obywatelskiego Akcja Demokratyczna i Forum Prawicy Demokratycznej, kierowana przez Tadeusza Mazowieckiego. W 1994 roku połączyła się z KLD w Unię Wolności.",
        "Polskie Stronnictwo Ludowe":
          "Partia ludowa o orientacji centrowej, związana ze środowiskiem wsi i rolników. W latach 90. kierowana przez Waldemara Pawlaka, współrządziła z SLD w latach 1993-1997.",
        "Sojusz Lewicy Demokratycznej":
          "Lewicowy sojusz powstały w 1991 roku, od 1999 roku partia, wywodząca się ze środowiska dawnej PZPR i SdRP. Z jego szeregów pochodził prezydent Aleksander Kwaśniewski.",
        "Konfederacja Polski Niepodległej":
          "Partia niepodległościowa założona w 1979 roku przez Leszka Moczulskiego, jedna z pierwszych zorganizowanych partii opozycyjnych w PRL. Łączyła hasła niepodległości z wizją silnego państwa.",
        "Samoobrona Rzeczpospolitej Polskiej":
          "Partia populistyczna i agrarna, założona w 1992 roku przez Andrzeja Leppera, wyrosła z ruchu protestów rolników. Domagała się wsparcia dla rolnictwa i ochrony krajowych producentów.",
        'Partia "X" Stana Tymińskiego':
          "Partia założona w 1990 roku przez Stana Tymińskiego, biznesmena z Kanady i Peru, który startował w wyborach prezydenckich w 1990 roku. Miała charakter populistyczny.",
        "Polska Zjednoczona Partia Robotnicza":
          "Partia komunistyczna, rządząca Polską od 1948 do 1990 roku, w systemie jednopartyjnym. Rozwiązała się w styczniu 1990 roku, a jej następczynią została Socjaldemokracja Rzeczypospolitej Polskiej.",
        'Akcja Wyborcza "Solidarność"':
          "Koalicja prawicowych ugrupowań wokół związku NSZZ „Solidarność”, utworzona w 1996 roku, kierowana przez Mariana Krzaklewskiego. Po wyborach 1997 roku współrządziła z Unią Wolności.",
        "Porozumienie Centtum":
          "Partia centroprawicowa założona w 1990 roku przez Jarosława Kaczyńskiego, popierająca Lecha Wałęsę w wyborach prezydenckich. Odwoływała się do wartości chrześcijańskich i dekomunizacji.",
        "Kongres Liberalno-Demokratyczny":
          "Partia liberalna założona w 1988 roku w Gdańsku, z Donaldem Tuskiem i Januszem Lewandowskim wśród liderów. Postulowała gospodarkę wolnorynkową; w 1994 roku połączyła się z Unią Demokratyczną.",
      },
    },
  },
  // #787
  "kraje-starozytne": {},
  // #788
  "preferencje-muzyczne": {},
  // #789
  "test-meskosci": {},
  // #790
  filozoficzny: {},
};
