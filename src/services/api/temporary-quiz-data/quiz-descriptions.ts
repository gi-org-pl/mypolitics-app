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
  "wyborczy-2023": {
    orientations: {
      PARTY: {
        Konfederacja:
          "Komitet Konfederacja Wolność i Niepodległość, z którego list startowali politycy Nowej Nadziei, Ruchu Narodowego i Konfederacji Korony Polskiej. Łączy wolnorynkowe postulaty gospodarcze z konserwatyzmem społecznym i akcentem na suwerenność państwa.",
        "Prawo i Sprawiedliwość":
          "Komitet partii Prawo i Sprawiedliwość, kierowanej przez Jarosława Kaczyńskiego, która rządziła w latach 2015-2023. Program łączy konserwatyzm społeczny z rozbudowanymi świadczeniami socjalnymi.",
        "Trzecia Droga":
          "Koalicja Polski 2050 Szymona Hołowni i Polskiego Stronnictwa Ludowego, którą tworzyły dwa ugrupowania o profilu centrowym. Zapowiadała politykę poza podziałem na dwa duże obozy.",
        Lewica:
          "Komitet ugrupowań lewicowych, przede wszystkim Nowej Lewicy i partii Razem. Program kładzie nacisk na usługi publiczne, prawa pracownicze i świeckość państwa.",
        "Koalicja Obywatelska":
          "Komitet kierowany przez Platformę Obywatelską Donalda Tuska, z Nowoczesną, Inicjatywą Polską i Zielonymi. Ugrupowanie o orientacji centrowej, liberalnej i proeuropejskiej.",
        "Bezpartyjni Samorządowcy":
          "Ruch samorządowców i lokalnych działaczy, który wyrósł z Dolnego Śląska. W wyborach do Sejmu w 2023 roku wystartował z własnymi listami, odwołując się do doświadczenia samorządowego.",
      },
      IDEOLOGY: {
        Liberalizm:
          "Nurt, który stawia w centrum wolność jednostki: swobody obywatelskie, gospodarkę rynkową i państwo prawa ograniczające władzę. W sprawach światopoglądowych zostawia wybór obywatelom.",
        Libertarianizm:
          "Pogląd, że państwo powinno być jak najmniejsze: chronić życie, wolność i własność, a poza tym nie wtrącać się ani w gospodarkę, ani w prywatne wybory obywateli.",
        "Konserwatyzmy liberalizm":
          "Połączenie wolnorynkowej gospodarki z przywiązaniem do tradycji, rodziny i religii. Państwo ma być oszczędne i nie przeszkadzać w przedsiębiorczości, ale stać na straży wspólnych wartości.",
        Konserwatyzm:
          "Nurt, który ceni ciągłość: tradycję, rodzinę, religię i sprawdzone instytucje. Zmiany społeczne przyjmuje ostrożnie i stopniowo, a państwo widzi jako strażnika wspólnoty.",
        Nacjonalizm:
          "Pogląd, że naród i jego interes są najważniejszym punktem odniesienia w polityce. Akcentuje suwerenność państwa, tożsamość narodową i sceptycyzm wobec przekazywania władzy instytucjom międzynarodowym.",
        Socjalliberalizm:
          "Nurt łączący wolności obywatelskie i gospodarkę rynkową z aktywną rolą państwa w wyrównywaniu szans: publiczną edukacją, ochroną zdrowia i wsparciem dla słabszych.",
        Socjaldemokracja:
          "Nurt, który chce łączyć gospodarkę rynkową z rozbudowanym państwem opiekuńczym: progresywnymi podatkami, silnymi usługami publicznymi, prawami pracowniczymi i ograniczaniem nierówności.",
        "Gospodarcza lewica":
          "Poglądy gospodarcze, według których państwo powinno aktywnie zmniejszać nierówności: wyższe podatki dla najlepiej zarabiających, rozbudowane świadczenia, usługi publiczne i ochrona pracowników.",
        "Gospodarcza prawica":
          "Poglądy gospodarcze, według których dobrobyt najlepiej tworzy wolny rynek: niskie podatki, mniej regulacji i przepisów, prywatna przedsiębiorczość i ograniczona rola państwa w gospodarce.",
        "Obyczajowa lewica":
          "Poglądy światopoglądowe otwarte na zmiany: rozdział państwa od Kościoła, szerokie prawa mniejszości i swoboda decyzji w sprawach osobistych, takich jak związki czy aborcja.",
        "Obyczajowa prawica":
          "Poglądy światopoglądowe przywiązane do tradycji: wartości chrześcijańskie, rodzina w tradycyjnym kształcie, ochrona życia od poczęcia i ostrożność wobec zmian obyczajowych.",
        Lewica:
          "Ogólna orientacja, która w gospodarce stawia na równość i aktywne państwo, a w sprawach światopoglądowych na postęp i prawa mniejszości. Łączy obie osie wyniku w jedną.",
        Prawica:
          "Ogólna orientacja, która w gospodarce stawia na wolny rynek i niskie podatki, a w sprawach światopoglądowych na tradycję i wspólnotę narodową. Łączy obie osie wyniku w jedną.",
      },
    },
  },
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
