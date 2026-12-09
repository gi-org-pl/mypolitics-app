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
  "2137values": {
    orientations: {
      IDEOLOGY: {
        Wolność:
          "Stanowisko, według którego jednostka powinna mieć jak najszerszy zakres własnych decyzji: o słowie, wyborach życiowych i działaniu. Państwo i inni ludzie mogą ją ograniczać tylko tam, gdzie jej działania naruszają wolność innych.",
        Bezpieczeństwo:
          "Stanowisko, według którego ochrona ludzi przed przemocą, przestępczością i zagrożeniami zewnętrznymi jest podstawowym zadaniem wspólnoty. Dla poczucia bezpieczeństwa akceptuje się większą kontrolę, nadzór i ograniczenia swobód.",
        Leseferyzm:
          "Pogląd, że gospodarka najlepiej działa, gdy państwo się do niej nie wtrąca. Ceny, płace i zasady konkurencji ustala swobodna wymiana między ludźmi, a rola państwa ogranicza się do ochrony własności i umów.",
        Regulacjonizm:
          "Pogląd, że państwo powinno aktywnie kształtować rynek za pomocą przepisów, nadzoru i standardów. Regulacje mają chronić konsumentów, pracowników i środowisko oraz ograniczać skutki nadużyć rynkowych i kryzysów.",
        Socjalizm:
          "Idea, że kluczowe zasoby gospodarcze powinny służyć ogółowi, a nie prywatnym właścicielom. Dąży do równości materialnej, uspołecznienia lub kontroli wspólnoty nad produkcją i do szerokich świadczeń dla wszystkich.",
        Kapitalizm:
          "System gospodarczy oparty na własności prywatnej środków produkcji, wolnym rynku i konkurencji. Zyski, inwestycje i przedsiębiorczość uznaje się za główny napęd rozwoju, a o podziale dóbr decyduje przede wszystkim rynek.",
        "Wolny handel":
          "Pogląd, że towary i usługi powinny przepływać między państwami bez ceł, kwot i innych barier. Zwolennicy wskazują na niższe ceny, większy wybór i korzyści z podziału pracy między krajami.",
        Protekcjonizm:
          "Polityka ochrony własnej gospodarki przed zagraniczną konkurencją za pomocą ceł, kwot i dotacji. Ma chronić krajowych producentów i miejsca pracy oraz wspierać rozwój rodzimych branż uznanych za ważne.",
        Decentralizacja:
          "Przekazywanie decyzji i środków z poziomu krajowego na niższe szczeble: regiony, gminy, lokalne społeczności. Zakłada, że sprawy najlepiej rozwiązują ci, którzy są najbliżej problemu i go znają.",
        Centralizacja:
          "Skupianie władzy i decyzji w jednym ośrodku, zwykle w rządzie krajowym. Ma zapewniać spójne zasady na całym terytorium, szybkie działanie i równe traktowanie obywateli niezależnie od miejsca zamieszkania.",
        Federalizm:
          "Ustrój, w którym władza jest podzielona między rząd centralny a względnie samodzielne części składowe, takie jak stany czy kraje związkowe. Każdy poziom ma własne kompetencje zapisane w konstytucji.",
        Unitaryzm:
          "Ustrój państwa jednolitego, w którym suwerenna władza należy do jednego ośrodka, a jednostki terytorialne działają w zakresie przyznanym im przez państwo. Prawo i administracja są spójne na całym terytorium.",
        Indywidualizm:
          "Pogląd, że najważniejszą wartością jest jednostka, jej prawa, autonomia i odpowiedzialność za własne życie. Interesy grupy czy wspólnoty nie powinny z zasady przeważać nad wyborami pojedynczego człowieka.",
        Kolektywizm:
          "Pogląd, że dobro wspólnoty, takiej jak rodzina, naród, klasa czy społeczeństwo, ma pierwszeństwo przed interesem jednostki. Ceni się solidarność, współdziałanie i wspólne cele ponad indywidualne ambicje.",
        Demokracja:
          "Ustrój, w którym władza pochodzi od obywateli i jest sprawowana przez wybory, rządy większości przy poszanowaniu praw mniejszości oraz publiczną kontrolę rządzących. Zakłada wolne media i możliwość zmiany władzy.",
        Autorytaryzm:
          "Pogląd, że silna władza, której nie ogranicza znacząco opozycja ani wolne wybory, zapewnia porządek i skuteczność. Posłuszeństwo wobec władzy stawia się wyżej niż swobody polityczne i pluralizm.",
        "Państwo minimalne":
          "Koncepcja państwa ograniczonego do niezbędnych zadań: ochrony życia, własności i egzekwowania umów, czyli policji, sądów i obrony. Pozostałe sprawy, od edukacji po ubezpieczenia, zostawia się obywatelom i rynkowi.",
        "Państwo opiekuńcze":
          "Koncepcja państwa, które przez podatki finansuje świadczenia i usługi publiczne, takie jak opieka zdrowotna, edukacja, emerytury czy zasiłki. Ma zapewniać każdemu minimum bytu i ograniczać nierówności społeczne.",
        Egalitaryzm:
          "Pogląd, że wszyscy ludzie mają równą wartość i powinni mieć równe prawa oraz szanse. W praktyce prowadzi do postulatów zmniejszania nierówności majątkowych i ułatwiania dostępu do edukacji i usług.",
        Elitaryzm:
          "Pogląd, że o sprawach publicznych powinni decydować ludzie wyróżniający się wiedzą, doświadczeniem lub zasługami. Zakłada, że różnice w kompetencjach uzasadniają nierówny wpływ na rządzenie i kierunek rozwoju.",
        Kara: "Podejście do wymiaru sprawiedliwości, w którym głównym celem jest sprawiedliwa odpłata za czyn, odstraszanie i izolowanie sprawców. Surowość i nieuchronność kary mają chronić społeczeństwo i potwierdzać obowiązujące normy.",
        Resocjalizacja:
          "Podejście do wymiaru sprawiedliwości, w którym głównym celem jest przywrócenie sprawcy do życia w społeczeństwie. Stawia na terapię, edukację i pracę, zakładając, że to zmniejsza ryzyko ponownego popełnienia przestępstwa.",
        Pacyfizm:
          "Pogląd, że wojna i przemoc zbrojna są niedopuszczalne, a spory powinno się rozwiązywać negocjacjami i środkami pokojowymi. W praktyce przekłada się na dążenie do rozbrojenia i ograniczania wydatków wojskowych.",
        Militaryzm:
          "Pogląd, że silna armia i gotowość do użycia siły są podstawą bezpieczeństwa i pozycji państwa. Wiąże się z wysokimi wydatkami na obronność, wysokim statusem wojska i uznaniem siły za narzędzie polityki.",
        Ekologia:
          "Pogląd, że ochrona przyrody i klimatu powinna mieć wysoki priorytet w decyzjach gospodarczych i społecznych. Zakłada ograniczanie emisji i zużycia zasobów, także kosztem tempa wzrostu gospodarczego.",
        Industrializm:
          "Pogląd, że rozwój przemysłu i wzrost produkcji są podstawą dobrobytu. Zakłada priorytet dla inwestycji, energii i miejsc pracy, a wymagania środowiskowe godzi się z potrzebami gospodarki.",
        "Postęp techniczny":
          "Przekonanie, że rozwój nauki i technologii, takich jak automatyzacja, sztuczna inteligencja czy nowe źródła energii, jest główną drogą do poprawy życia ludzi. Zachęca się do wdrażania innowacji i inwestowania w badania.",
        Prymitywizm:
          "Pogląd krytyczny wobec cywilizacji przemysłowej i technologicznej, który postuluje powrót do prostszego, bliższego naturze sposobu życia. Uważa, że rozwój techniczny oddala ludzi od przyrody i od siebie nawzajem.",
        Globalizm:
          "Podejście, według którego problemy, takie jak klimat, gospodarka czy bezpieczeństwo, wymagają współpracy ponad granicami. Popiera silne instytucje międzynarodowe, otwarte rynki i wspólne regulacje.",
        Izolacjonizm:
          "Polityka ograniczania zaangażowania państwa w sprawy zagraniczne, sojusze i organizacje międzynarodowe. Zakłada, że kraj powinien skupić się na własnych sprawach i nie wiązać się zobowiązaniami wobec innych.",
        Kosmopolityzm:
          "Pogląd, że wszyscy ludzie należą do jednej wspólnoty ludzkiej, a przynależność narodowa jest drugorzędna. Ceni otwartość na inne kultury, swobodę przemieszczania się i obywatelstwo w skali świata.",
        Nacjonalizm:
          "Ideologia, która za podstawową wspólnotę uznaje naród i przyznaje jego interesom, kulturze i suwerenności pierwszeństwo w życiu publicznym. Kładzie nacisk na tożsamość narodową, lojalność wobec państwa i ochronę własnych tradycji.",
        Multikulturalizm:
          "Pogląd, że w jednym społeczeństwie mogą równolegle trwać różne kultury, religie i języki, a państwo powinno to uznawać i wspierać. Różnorodność traktuje się jako element wspólnoty, nie jako problem.",
        Asymilacjonizm:
          "Podejście, według którego przybysze i mniejszości powinni przyjmować język, normy i zwyczaje większości. Oczekuje się wspólnej kultury publicznej jako podstawy spójności społecznej.",
        Tradycjonalizm:
          "Pogląd, że wartości, obyczaje i instytucje sprawdzone przez pokolenia, takie jak rodzina, religia czy lokalna kultura, należy zachowywać. Zmiany powinny być ostrożne i nie naruszać dziedzictwa.",
        Progresywizm:
          "Pogląd, że społeczeństwo powinno się stale zmieniać na lepsze przez reformy, nowe prawa i rozszerzanie równości. Chętnie rewiduje utarte normy, jeśli prowadzą one do wykluczenia lub nierówności.",
        Technokracja:
          "Koncepcja rządzenia, w której kluczowe decyzje podejmują eksperci i fachowcy na podstawie danych i wiedzy. Zakłada, że złożone problemy lepiej rozwiązują specjaliści niż rozstrzygnięcia podyktowane nastrojami opinii publicznej.",
        Populizm:
          "Styl działania publicznego, który przeciwstawia „lud” elitom i urzędnikom oraz twierdzi, że władza powinna wprost wyrażać wolę zwykłych obywateli. Opiera się na prostych hasłach i bezpośrednim kontakcie z wyborcami.",
        Religijność:
          "Pogląd, że wiara i wartości religijne powinny odgrywać ważną rolę w życiu osobistym i publicznym. Zakłada, że religia daje podstawy moralności i może wpływać na prawo, wychowanie i obyczaje.",
        Laicyzm:
          "Pogląd, że sfera publiczna i państwo powinny być neutralne światopoglądowo. Religia pozostaje sprawą prywatną, a prawo, szkoła i urzędy nie powinny opierać się na dogmatach żadnego wyznania.",
        Rewolucjonizm:
          "Pogląd, że głębokiej zmiany ustroju lub stosunków społecznych nie da się osiągnąć drobnymi poprawkami, lecz wymaga gruntownego przewrotu. Dopuszcza zerwanie z dotychczasowym porządkiem prawnym.",
        Reformizm:
          "Pogląd, że ustrój i społeczeństwo należy poprawiać stopniowo, przez zmiany prawa i instytucji w ramach istniejącego porządku. Ceni umiar, kompromis i przewidywalność kosztem gwałtownych przełomów.",
      },
    },
  },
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
