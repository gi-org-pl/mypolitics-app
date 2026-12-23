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
        "Konserwatywny liberalizm":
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
  "600-pytan": {
    orientations: {
      IDEOLOGY: {
        "Etatyzm społeczny":
          "Pogląd, że państwo powinno aktywnie kształtować życie społeczne i obyczajowe: wyznaczać normy zachowania i chronić przyjęty porządek wartości. Wspólne zasady mają tu pierwszeństwo przed swobodą jednostki w sprawach osobistych.",
        "Pro-choice":
          "Stanowisko, że decyzja o przerwaniu ciąży należy do kobiety, a prawo powinno zapewniać jej dostęp do legalnego i bezpiecznego zabiegu. Opiera się na prawie do decydowania o własnym ciele i zdrowiu.",
        "Pro-gun":
          "Stanowisko, że obywatele powinni mieć prawo do posiadania broni palnej, także do samoobrony, a ograniczenia jej dostępu powinny być niewielkie. Wychodzi z założenia, że uzbrojony obywatel sam zapewnia sobie bezpieczeństwo i chroni swoją wolność.",
        Decentralizacja:
          "Przekazywanie decyzji i środków z centrum na niższe szczeble: do regionów, gmin i społeczności lokalnych. Zakłada, że sprawy najlepiej rozstrzygają ci, których dotyczą, i że władza powinna być rozproszona.",
        Prymitywizm:
          "Pogląd, że rozwój techniki i cywilizacji przemysłowej ogranicza człowieka i niszczy środowisko. Postuluje ograniczenie technologii lub powrót do prostszego, bliższego naturze sposobu życia w niewielkich wspólnotach.",
        "Rząd Światowy":
          "Pogląd, że sprawy wspólne dla całej ludzkości, takie jak pokój, klimat czy prawa człowieka, powinna rozstrzygać jedna władza ponad państwami. Oznacza to przeniesienie części suwerenności państw na poziom globalny.",
        "Pro-life":
          "Stanowisko, że życie ludzkie zasługuje na ochronę od poczęcia, więc przerywanie ciąży powinno być zakazane lub mocno ograniczone przez prawo. Podkreśla prawa nienarodzonego dziecka.",
        "Religijność (do zmiany)":
          "Pogląd, że religia powinna mieć ważne miejsce w życiu publicznym, a wartości religijne być punktem odniesienia dla prawa, edukacji i obyczajów. Wiara jest tu sprawą wspólnoty, a nie tylko prywatnym wyborem.",
        Sekularyzm:
          "Pogląd, że państwo i instytucje publiczne powinny być oddzielone od religii i neutralne światopoglądowo. Wiara jest sprawą prywatną każdego obywatela, a prawo nie powinno wynikać z doktryny żadnego wyznania.",
        Eurofederalizm:
          "Dążenie do przekształcenia Unii Europejskiej w państwo federalne ze wspólnym rządem, budżetem i polityką zagraniczną. Państwa członkowskie zachowują wtedy tylko część kompetencji, podobnie jak stany w federacji.",
        "Europa Tysiąca Liechtensteinów":
          "Wizja Europy podzielonej na bardzo wiele małych państw lub regionów o szerokiej samodzielności, na wzór Liechtensteinu, które współpracują ze sobą, ale nie tworzą jednego dużego państwa ani wielkich mocarstw.",
        Izolacjonizm:
          "Pogląd, że państwo powinno trzymać się z dala od cudzych sporów i konfliktów, ograniczać sojusze wojskowe i angażować się za granicą tylko w obronie własnych, ściśle rozumianych interesów.",
        Cenzura:
          "Stanowisko, że władza lub inne instytucje mogą ograniczać publikowanie treści uznanych za szkodliwe, obraźliwe albo zagrażające porządkowi, moralności lub bezpieczeństwu państwa.",
        "Państwo Minimalne":
          "Pogląd, że państwo powinno ograniczyć się do ochrony bezpieczeństwa, własności i wykonywania umów, czyli do wojska, policji i sądów. Pozostałe sprawy należą do jednostek, rodzin i rynku.",
        "Kara Śmierci":
          "Stanowisko, że za najcięższe przestępstwa państwo może orzekać i wykonywać karę śmierci, jako sprawiedliwą odpłatę i środek odstraszający. Przeciwnicy tej kary uznają ją za niedopuszczalną.",
        "Demokracja bezpośrenia":
          "Postulat, by obywatele sami rozstrzygali ważne sprawy w referendach i głosowaniach, a nie tylko wybierali przedstawicieli, którzy decydują w ich imieniu. Władza pozostaje jak najbliżej głosujących.",
        "Supremacja Rasowa":
          "Przekonanie, że jedna rasa jest z natury lepsza od pozostałych i powinna mieć nad nimi pierwszeństwo lub władzę. Pogląd ten nie znajduje potwierdzenia w nauce i przeczy zasadzie równych praw wszystkich ludzi.",
        "Egalitaryzm Rasowy":
          "Pogląd, że wszyscy ludzie, niezależnie od rasy i pochodzenia etnicznego, mają takie same prawa i zasługują na równe traktowanie. Prawo powinno zakazywać dyskryminacji ze względu na rasę.",
        "Egalitaryzm płciowy":
          "Pogląd, że kobiety i mężczyźni powinni mieć takie same prawa, możliwości i obowiązki. Prawo i instytucje powinny usuwać nierówności płci, na przykład w pracy, wynagrodzeniach i życiu publicznym.",
        "Wolność Słowa":
          "Pogląd, że każdy ma prawo swobodnie wyrażać opinie i rozpowszechniać informacje bez kontroli władzy. Ograniczenia, jeśli w ogóle, powinny być wąskie i dotyczyć głównie wzywania do przemocy.",
        Interwencjonizm:
          "Pogląd, że państwo powinno aktywnie angażować się w sprawy międzynarodowe: wspierać sojuszników, uczestniczyć w misjach i w razie potrzeby interweniować, także zbrojnie, w obronie pokoju, praw człowieka lub własnych interesów.",
        Euroreformizm:
          "Pogląd, że Unia Europejska powinna zostać zachowana, ale zreformowana: usprawnić instytucje, zwiększyć przejrzystość i poprawić zasady działania, bez przekształcania jej w państwo federalne i bez wychodzenia z niej.",
        "Reprezentacja natywna":
          "Idea, by przedstawiciele w organach władzy pochodzili z danej społeczności i ją reprezentowali, a nie byli wybierani wyłącznie według partyjnych list. Władza ma wyrastać z lokalnej wspólnoty.",
        Technokracja:
          "Koncepcja, że rządzić powinni eksperci i specjaliści, a decyzje państwowe opierać się na wiedzy, danych i kompetencjach, a nie na rywalizacji partii czy sporach ideologicznych.",
        Infoanarchizm:
          "Pogląd, że informacja powinna być wolna i swobodnie dostępna dla wszystkich. Postuluje zniesienie lub ograniczenie praw autorskich i patentów oraz sprzeciwia się kontroli państwa nad internetem.",
        "Gospodarka planowa":
          "System gospodarczy, w którym państwo lub organ centralny z góry planuje, co, ile i dla kogo się produkuje, zamiast zostawiać to cenom i rynkowi. Znany m.in. z gospodarek państw komunistycznych.",
        Anarchia:
          "Postulat społeczeństwa bez państwa, w którym ludzie organizują się dobrowolnie i bez przymusowej władzy. Zakłada, że wspólnota potrafi sama ustalać zasady i rozstrzygać spory.",
        Etatyzm:
          "Pogląd, że państwo powinno mieć silną, centralną rolę w zarządzaniu gospodarką i życiem społecznym. Władza publiczna ustala zasady, kieruje zasobami i zapewnia porządek.",
        Panarchizm:
          "Idea, że ludzie mogą dobrowolnie wybierać, któremu systemowi rządów lub prawu podlegają, a różne ustroje współistnieją na tym samym terytorium jako konkurujące ze sobą organizacje.",
        Demilitaryzacja:
          "Stanowisko, że państwo powinno ograniczyć siły zbrojne i wydatki na zbrojenia, a w skrajnej wersji rozwiązać armię. Bezpieczeństwo ma opierać się na dyplomacji, współpracy i rozbrojeniu.",
        Rewolucjonizm:
          "Pogląd, że głęboką zmianę ustroju lub porządku społecznego trzeba przeprowadzić szybko i gruntownie, także poza obowiązującym prawem, a nie drogą stopniowych reform.",
        Korporacjonizm:
          "Koncepcja organizowania państwa i gospodarki wokół korporacji zawodowych, które zrzeszają pracodawców i pracowników danej branży i współdecydują o gospodarce. Inspirowała ją katolicka nauka społeczna, realizowano ją m.in. we faszystowskich Włoszech.",
        Syndykalizm:
          "Nurt ruchu robotniczego, według którego gospodarką powinny zarządzać związki zawodowe i zrzeszenia pracowników. Narzędziami walki są strajk i akcje bezpośrednie, a docelowo przejęcie zakładów przez pracowników.",
        "Laborystyczna teoria wartości":
          "Teoria ekonomiczna, według której wartość towaru wynika z ilości pracy potrzebnej do jego wytworzenia. Rozwijali ją klasyczni ekonomiści, a Karol Marks uczynił ją podstawą krytyki wyzysku w kapitalizmie.",
        "Anti-gun":
          "Stanowisko, że dostęp obywateli do broni palnej powinien być mocno ograniczony lub zakazany. Argumentuje, że mniej broni w obiegu oznacza mniej przemocy i większe bezpieczeństwo publiczne.",
        Georgizm:
          "Doktryna wywodząca się od Henry'ego George'a: ziemia i zasoby naturalne należą do wszystkich, a źródłem dochodów państwa powinien być podatek od wartości ziemi, przy ograniczeniu innych obciążeń.",
        Imperializm:
          "Polityka rozszerzania władzy państwa na inne terytoria i narody przez podbój, kolonizację albo polityczną i gospodarczą dominację. Znana z historii wielkich imperiów.",
        "Ateizm państwowy":
          "Polityka, w której państwo promuje ateizm, a religię ogranicza lub zwalcza w życiu publicznym. Realizowano ją m.in. w Związku Radzieckim i w innych państwach komunistycznych.",
        Korporatokracja:
          "System, w którym realną władzę mają wielkie korporacje, a ich interesy w decydujący sposób wpływają na państwo i stanowione prawo. Rządy stają się w praktyce zapleczem wielkiego biznesu.",
        "Socjalizm cytrynowy":
          'Praktyka lub poparcie dla ratowania przez państwo upadających firm ze środków publicznych. W angielskim określeniu „lemon socialism" straty ponosi ogół podatników, a zyski zostają prywatne.',
        Separatyzm:
          "Dążenie regionu lub grupy narodowej do oddzielenia się od państwa i utworzenia własnego państwa albo uzyskania pełnej niezależności politycznej.",
        Agraryzm:
          "Pogląd, że rolnictwo i życie na wsi są podstawą gospodarki i społeczeństwa, a państwo powinno chronić rolników i drobne gospodarstwa. Ruchy agrarne były ważne w polityce wielu krajów Europy Środkowej, w tym Polski.",
        "Obowiązkowe szczepienia":
          "Stanowisko, że szczepienia ochronne powinny być obowiązkowe z mocy prawa, bo chronią zdrowie publiczne i odporność zbiorową, nawet kosztem swobody decyzji jednostki.",
        Oligarchia:
          "Ustrój, w którym władzę sprawuje wąska grupa osób wyróżniająca się bogactwem, pochodzeniem lub wpływami. Decyzje państwa zależą od interesów tej grupy, a nie od woli większości.",
        Reformizm:
          "Pogląd, że ustrój i społeczeństwo należy zmieniać stopniowo, drogą ustaw, reform i kompromisu, w ramach obowiązujących instytucji, bez gwałtownego przewrotu.",
        Antysemityzm:
          "Uprzedzenie i wrogość wobec Żydów jako grupy, od dyskryminacji po prześladowania. W XX wieku była elementem ideologii nazistowskiej i doprowadziła do Zagłady. Przeczy zasadzie równych praw wszystkich ludzi.",
        "Darwinizm społeczny":
          "Pogląd przenoszący ideę doboru naturalnego na społeczeństwo: w rywalizacji wygrywają najsilniejsi lub najlepiej przystosowani, a państwo nie powinno chronić słabszych. Popularny w XIX i na początku XX wieku.",
        Antyautorytaryzm:
          "Sprzeciw wobec władzy opartej na przymusie i posłuszeństwie. Podkreśla wolność jednostki, kontrolę rządzących przez obywateli i równe zasady dla wszystkich.",
        Antydemokracja:
          "Pogląd odrzucający demokrację jako sposób rządzenia. Władzę mieliby sprawować jednostka, elita, eksperci albo tradycyjne instytucje, a nie większość obywateli w wyborach.",
        "Test wykonywany ideowo":
          "Cecha osoby, która odpowiadała w quizie zgodnie z własnymi przekonaniami i ideałami, tak jak chciałaby urządzić świat, niezależnie od tego, czy jest to dziś wykonalne.",
        "Test wykonywany pragmatycznie":
          "Cecha osoby, która odpowiadała w quizie z myślą o tym, co jest wykonalne i skuteczne w praktyce, nawet jeśli odbiega to od jej ideałów.",
        Pobór:
          "Stanowisko, że obywatele, zwykle mężczyźni, powinni podlegać obowiązkowej służbie wojskowej, aby państwo miało przeszkolone rezerwy. Przeciwnicy popierają armię zawodową i dobrowolną służbę.",
        "Dzień Sznura":
          "Określenie wywodzące się z neonazistowskiej powieści „Dzienniki Turnera”, oznaczające przemocowy odwet na przeciwnikach politycznych. Cecha oznacza aprobatę dla przemocy wobec przeciwników politycznych.",
      },
      PARTY: {
        Anarchokapitalizm:
          "Ideologia dążąca do zniesienia państwa i zastąpienia go dobrowolnymi umowami na wolnym rynku. Ochronę, sądy i infrastrukturę zapewniają firmy prywatne. Rozwijał ją m.in. Murray Rothbard.",
        Minarchizm:
          "Pogląd, że państwo powinno być minimalne i ograniczać się do ochrony życia, własności i egzekwowania umów, czyli do policji, wojska i sądów. Wszystko inne zostawia się jednostkom i rynkowi.",
        Korwinizm:
          "Zbiór poglądów związanych z Januszem Korwin-Mikkem: liberalizm gospodarczy, niskie podatki i ograniczenie roli państwa, krytyka socjalizmu i integracji europejskiej, a także poglądy konserwatywne i monarchistyczne.",
        "Narodowy Socjalizm":
          "Ideologia nazistowska, sformułowana w Niemczech w XX wieku i realizowana przez NSDAP pod wodzą Adolfa Hitlera w III Rzeszy. Opierała się na rasizmie, antysemityzmie, nacjonalizmie i władzy wodza. Jej realizacja doprowadziła do Zagłady i II wojny światowej.",
        Faszyzm:
          "Ideologia powstała we Włoszech po I wojnie światowej, rządząca tam pod wodzą Benita Mussoliniego. Głosi nacjonalizm, państwo totalne, kult wodza i korporacjonizm oraz odrzuca liberalizm i komunizm.",
        Marksizm:
          "Nurt oparty na pismach Karola Marksa i Fryderyka Engelsa: historia to walka klas, kapitalizm opiera się na wyzysku robotników, a rewolucja proletariatu ma doprowadzić do społeczeństwa bezklasowego i wspólnej własności środków produkcji.",
        Anarchoprymitywizm:
          "Nurt anarchizmu odrzucający państwo, a także cywilizację przemysłową, a często i rolnictwo. Postuluje powrót do życia w małych wspólnotach zbieracko-łowieckich, bliskich naturze.",
        Anarchokomunizm:
          'Nurt anarchizmu łączący brak państwa ze wspólną własnością środków produkcji. Opiera się na dobrowolnych wspólnotach i zasadzie „od każdego według możliwości, każdemu według potrzeb". Rozwijał go m.in. Piotr Kropotkin.',
        "Anarchizm egoistyczny":
          'Nurt anarchizmu odrzucający państwo i wszelkie zewnętrzne autorytety w imię suwerenności jednostki i jej własnego interesu. Wiąże się z pismami Maksa Stirnera, autora „Jedynego i jego własności".',
        Paleolibertarianizm:
          "Odmiana libertarianizmu łącząca ograniczone państwo i wolny rynek z kulturowym konserwatyzmem oraz obroną tradycyjnych instytucji, takich jak rodzina i religia. Kojarzona z Murrayem Rothbardem i Lewem Rockwellem.",
        Socjaldemokracja:
          "Reformistyczny nurt lewicy, który łączy demokrację parlamentarną i gospodarkę rynkową z rozbudowanym państwem opiekuńczym, podatkami progresywnymi, prawami pracowniczymi i ochroną socjalną.",
        Socjalliberalizm:
          "Odmiana liberalizmu, która łączy wolność jednostki i gospodarkę rynkową z aktywną rolą państwa w zapewnianiu równych szans, na przykład przez edukację, ochronę zdrowia i zabezpieczenie społeczne.",
        "Klasyczny Liberalizm":
          "Nurt liberalizmu wywodzący się z oświecenia, który kładzie nacisk na wolność jednostki, własność prywatną, wolny rynek i rządy prawa. Władza państwa ma być ograniczona i podlegać kontroli.",
        Agoryzm:
          'Odmiana anarchizmu rynkowego sformułowana przez Samuela Edwarda Konkina III. Zakłada działanie w „kontrgospodarce" poza kontrolą państwa, odmowę płacenia podatków i wolny, niezależny od władzy rynek.',
        "Narodowy bolszewizm":
          "Nurt łączący elementy komunizmu lub radykalnego socjalizmu z nacjonalizmem. Rozwijany m.in. w Niemczech w latach 20. i 30. XX wieku, głosi silne państwo, gospodarkę kontrolowaną przez państwo i niezależność narodową.",
        Anarchizm:
          "Ruch odrzucający przymusową władzę państwa i hierarchię na rzecz dobrowolnych zrzeszeń. Ma wiele odmian, od indywidualistycznych po komunistyczne, które różnią się poglądem na własność i gospodarkę.",
        "Socjalizm demokratyczny":
          "Nurt socjalizmu dążący do zmian drogą demokratyczną, przez wybory i reformy, a nie rewolucję. Zakłada społeczną kontrolę nad kluczowymi gałęziami gospodarki, silne związki zawodowe i pluralizm polityczny.",
        "Konserwatywny liberalizm":
          "Połączenie wolności gospodarczej i ograniczonego państwa z poszanowaniem tradycji, rodziny i religii. Preferuje stopniowe zmiany i ostrożność wobec radykalnych reform obyczajowych.",
        Mutualizm:
          "Nurt wywodzący się od Pierre'a-Josepha Proudhona: gospodarka oparta na wzajemnej wymianie, spółdzielniach i kredycie bez odsetek. Własność ma wynikać z własnej pracy, bez wyzysku i bez państwowego przymusu.",
        Anarchosyndykalizm:
          "Nurt anarchizmu, w którym związki zawodowe są narzędziem obalenia kapitalizmu i państwa, głównie przez strajk powszechny. Gospodarką mają samorządnie zarządzać pracownicy. Silny był m.in. w Hiszpanii.",
        "Socjalizm rynkowy":
          "Model, w którym przedsiębiorstwa są własnością społeczną lub spółdzielczą, ale działają na rynku: ceny i konkurencja zastępują centralny plan. Elementy tego modelu miała m.in. samorządowa gospodarka Jugosławii.",
        "Narodowy kapitalizm":
          "Ustrój gospodarczy oparty na własności prywatnej i rynku, w którym nadrzędny jest interes narodu. Państwo chroni rodzime firmy i rynek pracy, na przykład przez cła, a kapitał ma pozostawać w rękach obywateli.",
        Paleokonserwatyzm:
          "Odmiana konserwatyzmu, zwłaszcza amerykańska, kładąca nacisk na tradycję, religię, naród i ograniczenie imigracji. Sprzeciwia się interwencjom zagranicznym i rozrostowi władzy federalnej, a spiera się z neokonserwatyzmem.",
        Neokonserwatyzm:
          "Amerykański nurt konserwatywny, który powstał w USA w latach 60. i 70. XX wieku. Opowiada się za silną polityką zagraniczną, wspieraniem demokracji, w tym przez interwencje, oraz mocną armią, przy zachowaniu wolnego rynku.",
        Dengizm:
          'Polityka gospodarcza Deng Xiaopinga w Chinach od końca lat 70.: reformy rynkowe i otwarcie na zagranicę przy utrzymaniu rządów jednej partii komunistycznej, określana jako „socjalizm o chińskiej specyfice".',
        Strasseryzm:
          "Odłam nazizmu związany z braćmi Gregorem i Ottonem Strasserami. Łączył nacjonalizm z antykapitalistycznym, socjalistycznym akcentem, a w NSDAP przegrał z linią Hitlera.",
        "Marksizm-leninizm":
          "Doktryna państwowa Związku Radzieckiego: marksizm rozwinięty przez Lenina. Zakłada partię awangardy, rewolucję i dyktaturę proletariatu, państwo jednopartyjne oraz gospodarkę planową; ideologia państw komunistycznych XX wieku.",
        Pinochetyzm:
          "Poglądy i polityka rządów Augusto Pinocheta w Chile w latach 1973-1990: autorytarna władza wojskowa, antykomunizm i reformy rynkowe inspirowane Chicago Boys, połączone z represjami wobec opozycji.",
        Minarchosocjalizm:
          "Połączenie postulatu minimalnego państwa z socjalistycznymi ideami wspólnej, spółdzielczej własności i solidarności. Zmiany mają wynikać z dobrowolnej współpracy ludzi, a nie z rozbudowanej władzy państwa.",
        "Narodowy konserwatyzm":
          "Konserwatyzm podkreślający naród, suwerenność, tradycję i kulturę narodową. Popiera silne państwo, ostrożną politykę wobec imigracji i zachowuje dystans do integracji ponadnarodowej.",
        "Kapitalizm państwowy":
          "System, w którym obok rynku państwo jest właścicielem lub kontrolerem kluczowych przedsiębiorstw i samo prowadzi działalność gospodarczą. Zysk z nich trafia do państwa, a nie do prywatnych właścicieli.",
        Stalinizm:
          "System rządów Józefa Stalina w ZSRR od połowy lat 20. do 1953 roku: marksizm-leninizm z władzą jednej partii i wodza, kolektywizacją, planowym uprzemysłowieniem, kultem jednostki i masowymi represjami.",
        "Polski falangizm":
          "Polska odmiana ideologii falangistowskiej, związana z ruchem narodowo-radykalnym Falanga z lat 30. XX wieku. Łączyła nacjonalizm i katolicyzm z postulatem silnego państwa i gospodarki opartej na korporacjach.",
        Frankizm:
          "Ideologia i system rządów Francisca Franco w Hiszpanii w latach 1939-1975: autorytarna władza wodza, nacjonalizm, katolicyzm narodowy, antykomunizm, jedna legalna partia i centralizm.",
        Hoppeanizm:
          "Nurt libertarianizmu związany z Hansem-Hermannem Hoppem. Opiera się na prywatnej własności i swobodzie zrzeszania się, krytykuje państwo, także demokratyczne, i postuluje społeczeństwo oparte na prawie prywatnym.",
        "Konserwatywny socjalizm":
          "Połączenie tradycyjnych wartości, rodziny, religii i autorytetu z interwencją państwa w gospodarkę i rozbudowaną polityką społeczną. Państwo ma dbać o wspólnotę i bezpieczeństwo socjalne obywateli.",
        Ekofaszyzm:
          'Określenie ideologii łączącej autorytaryzm i nacjonalizm o rysach faszystowskich z ochroną środowiska. Przyroda i wspólnota narodowa stoją tu przed prawami jednostki; często wiąże się to z hasłem „krwi i ziemi".',
        "Konserwatyzm paternalistyczny":
          'Odmiana konserwatyzmu, według której elity mają obowiązek dbać o niższe warstwy społeczeństwa. Zachowuje hierarchię i tradycję, ale popiera politykę społeczną łagodzącą nierówności. Kojarzona z ideą „jednego narodu" Benjamina Disraelego.',
        Liberalizm:
          "Nurt, w którym podstawą są wolność jednostki, prawa człowieka, rządy prawa i ograniczona władza państwa. Wspiera pluralizm, własność prywatną i wolność gospodarczą.",
        "Monarcho-kapitalizm":
          "Połączenie wolnorynkowej gospodarki i własności prywatnej z ustrojem monarchicznym, w którym władca zarządza państwem na wzór właściciela, dbając o jego trwały rozwój.",
        Neolibertarianizm:
          "Nurt zbliżony do libertarianizmu, który popiera ograniczone państwo, wolność jednostki i wolny rynek, a przy tym aktywną politykę zagraniczną i silną obronę kraju.",
        Socjalautorytaryzm:
          "Połączenie rozbudowanej opieki socjalnej i kontroli państwa nad gospodarką z autorytarnym sprawowaniem władzy. Bezpieczeństwo socjalne i porządek mają tu pierwszeństwo przed swobodami politycznymi.",
        Anarchopacyfizm:
          "Nurt anarchizmu łączący odrzucenie państwa z bezwzględnym niestosowaniem przemocy. Zmian należy dokonywać przez pokojowy opór i dobrowolną współpracę. Inspirował go m.in. Lew Tołstoj.",
        Trockizm:
          "Nurt marksizmu związany z Lwem Trockim: teoria rewolucji permanentnej, międzynarodowa rewolucja robotnicza, demokracja robotnicza i krytyka biurokracji w ZSRR.",
        Socjallibertarianizm:
          "Połączenie dużej swobody jednostki, zwłaszcza w sprawach obyczajowych, z poparciem dla roli państwa w zapewnianiu równych szans i podstawowego bezpieczeństwa społecznego.",
        "Lewicowy nacjonalizm":
          "Nacjonalizm połączony z lewicową polityką społeczną: niepodległość i prawo narodu do samostanowienia idą w parze z równością społeczną i interwencją państwa. Często występował w ruchach wyzwolenia narodowego.",
        "Opiekuńczy szowinizm":
          "Poparcie dla państwa opiekuńczego przy ograniczeniu świadczeń do obywateli lub rodzimych mieszkańców. Zakłada, że z zasiłków i usług publicznych powinni korzystać głównie członkowie wspólnoty narodowej, a nie imigranci.",
        "Socjalizm Gandhijski":
          "Nurt inspirowany Mohandasem Gandhim: niestosowanie przemocy, skromne życie, samowystarczalne wsie, decentralizacja i troska o dobro najuboższych. Własność traktuje się jako powierzoną do wspólnego pożytku.",
        "Liberalny konserwatyzm":
          "Konserwatyzm, który ceni tradycyjne instytucje i stopniowe zmiany, ale uznaje swobody jednostki, rządy prawa i wolny rynek. W kwestiach obyczajowych bywa ostrożny, lecz nie dąży do przymusu.",
        "Narodowy syndykalizm":
          "Połączenie syndykalizmu z nacjonalizmem: gospodarka ma opierać się na związkach i korporacjach pracowniczych w obrębie silnego państwa narodowego. Idee tego typu rozwijano m.in. w Hiszpanii lat 30. XX wieku.",
        Liberałtarianizm:
          "Połączenie liberalizmu i libertarianizmu: duża swoboda jednostki i wolny rynek przy akceptacji niewielkiej roli państwa, na przykład w ochronie praw obywatelskich i zapewnianiu podstawowych usług.",
        "Wolnościowy socjalizm rynkowy":
          "Wizja gospodarki opartej na samorządnych spółdzielniach pracowniczych i dobrowolnej wymianie rynkowej, bez państwa i bez prywatnego kapitału wynajmującego pracowników. Nawiązuje do myśli Proudhona i Benjamina Tuckera.",
        "Konserwatyzm amerykański":
          "Nurt polityczny w USA, który ceni ograniczony rząd federalny, wolny rynek, silną obronę, wartości religijne i rodzinne, Konstytucję oraz prawo do posiadania broni.",
        "Liberalizm amerykański":
          "W Stanach Zjednoczonych nurt środowiska lewicowo-centrowego: poparcie dla roli rządu w gospodarce i opiece socjalnej, praw mniejszości, swobód obyczajowych i ochrony środowiska.",
        "Socjalizm chrześcijański":
          "Nurt łączący wartości chrześcijańskie, takie jak solidarność, miłosierdzie i sprawiedliwość społeczna, z postulatem uspołecznienia gospodarki i ochrony najsłabszych.",
        "Chrześcijański komunizm":
          "Nurt, który postuluje wspólnotę dóbr wzorowaną na pierwszych gminach chrześcijańskich opisanych w Dziejach Apostolskich. Opiera się na dobrowolnym dzieleniu się własnością i równości ludzi.",
        "Narodowy anarchizm":
          "Pogląd łączący odrzucenie państwa z tożsamością narodową i etniczną. Postuluje samorządne wspólnoty narodowe lub etniczne zamiast państwa. To nurt niewielki i marginalny.",
        "Nowa Nadzieja":
          "Partia założona w 2015 roku jako KORWiN, później przemianowana na Nową Nadzieję i kierowana przez Sławomira Mentzena. Należy do Konfederacji, łączy wolny rynek z konserwatyzmem.",
        "Konfederacja Korony Polskiej":
          "Partia prawicowa kierowana przez Grzegorza Brauna, odwołująca się do katolicyzmu i tradycji monarchicznej. Łączy poglądy narodowe i konserwatywne z silnym akcentem na suwerenność państwa.",
        "Kukiz'15":
          "Ruch polityczny Pawła Kukiza, który w 2015 roku wprowadził swoich posłów do Sejmu. Postuluje jednomandatowe okręgi wyborcze i rozwiązania demokracji bezpośredniej, jak referenda.",
        Libertarianie:
          "Niewielkie ugrupowanie o profilu libertariańskim. Opowiada się za wolnym rynkiem, niskimi podatkami i szerokimi wolnościami osobistymi.",
        "Możemy!":
          "Niewielkie ugrupowanie o profilu liberalnym, deklarujące wolność osobistą i gospodarczą oraz poparcie dla integracji europejskiej.",
        ".Nowoczesna":
          "Partia liberalna założona w 2015 roku przez Ryszarda Petru. Postuluje gospodarkę rynkową, niższe podatki i wolności obywatelskie; od 2018 roku współtworzy Koalicję Obywatelską.",
        "Polska Partia Socjalistyczna":
          "Jedna z najstarszych polskich partii, założona w 1892 roku, odtworzona pod koniec lat 80. Ma orientację socjalistyczną i socjaldemokratyczną.",
        "Polskie Stronnictwo Ludowe":
          "Partia ludowa o orientacji centrowej, związana ze wsią i rolnictwem, od 2015 roku kierowana przez Władysława Kosiniaka-Kamysza. W 2023 roku startowała w ramach Trzeciej Drogi.",
        "Ruch Narodowy":
          "Ugrupowanie nacjonalistyczne założone w 2012 roku. Postuluje silne państwo narodowe i konserwatyzm społeczny; wchodzi w skład Konfederacji.",
        "Solidarna Polska":
          "Partia konserwatywna założona w 2012 roku przez Zbigniewa Ziobrę, który wcześniej należał do PiS. Wchodziła w skład Zjednoczonej Prawicy, później zmieniła nazwę na Suwerenna Polska.",
        "Unia Europejskich Demokratów":
          "Partia centrowa o profilu socjalliberalnym i proeuropejskim, powstała w 2016 roku z połączenia Partii Demokratycznej i Europejskich Demokratów.",
        Wiosna:
          "Partia lewicowa założona w 2019 roku przez Roberta Biedronia. W tym samym roku zdobyła mandaty w Parlamencie Europejskim, a później weszła w skład koalicji Lewica.",
        "Partia Zieloni":
          "Polska partia ekologiczna założona w 2003 roku. Opowiada się za ochroną środowiska i klimatu, polityką społeczną i prawami człowieka; współtworzy Koalicję Obywatelską.",
        "Platforma Obywatelska":
          "Partia założona w 2001 roku, kierowana przez Donalda Tuska, o orientacji centrowej, liberalnej i proeuropejskiej. Należy do Europejskiej Partii Ludowej i współtworzy Koalicję Obywatelską.",
        Razem:
          "Partia lewicowa założona w 2015 roku, kierowana kolegialnie. Postuluje rozwiniętą politykę socjalną, prawa pracownicze i silne usługi publiczne.",
        "Unia Pracy":
          "Partia lewicowa założona w 1992 roku, wywodząca się z opozycji solidarnościowej. Opiera się na socjaldemokracji i stawia na ochronę praw pracowniczych oraz sprawiedliwość społeczną.",
        "Porozumienie Jarosława Gowina":
          "Partia centroprawicowa kierowana przez Jarosława Gowina, o profilu konserwatywno-liberalnym. Przez kilka lat wchodziła w skład koalicji Zjednoczonej Prawicy.",
        "Narodowe Odrodzenie Polski":
          "Partia nacjonalistyczna, wywodząca się z grupy założonej w 1981 roku, od 1992 roku działająca jako partia, kierowana przez Adama Gmurczyka. Odwołuje się do idei narodowo-radykalnych.",
        "Prawo i Sprawiedliwość":
          "Partia założona w 2001 roku, kierowana przez Jarosława Kaczyńskiego, o orientacji narodowo-konserwatywnej. Rządziła w latach 2005-2007 oraz 2015-2023.",
        "Komunistyczna Partia Polski":
          "Partia komunistyczna założona w 2002 roku, nawiązująca do tradycji ruchu komunistycznego. Postuluje własność społeczną środków produkcji i gospodarkę planową.",
        PolExit:
          "Partia zwolenników wyjścia Polski z Unii Europejskiej, założona w 2019 roku, kierowana przez Stanisława Żółtka. Głównym postulatem jest opuszczenie Unii i odzyskanie pełnej suwerenności.",
        "Polska 2050 Szymona Hołowni":
          "Ruch społeczny i partia założone przez Szymona Hołownię, który wystartował w wyborach prezydenckich w 2020 roku. Ugrupowanie centrowe; w 2023 roku startowało w koalicji Trzecia Droga.",
        "Federacja dla Rzeczypospolitej":
          "Partia założona w 2018 roku przez posła Marka Jakubiaka, który odszedł z Kukiz'15. Miała łączyć mniejsze ugrupowania prawicowe i niepodległościowe.",
        AgroUnia:
          "Ruch rolniczy założony w 2018 roku przez Michała Kołodziejczaka, później zarejestrowany jako partia. Reprezentuje interesy rolników i mieszkańców wsi.",
        Wolnościowcy:
          "Partia libertariańska założona w 2022 roku przez byłych członków KORWiN, m.in. Artura Dziambora i Jakuba Kuleszę. Postuluje gospodarkę wolnorynkową, niskie podatki i szerokie wolności osobiste.",
      },
    },
  },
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
        "Samoobrona Rzeczypospolitej Polskiej":
          "Partia populistyczna i agrarna, założona w 1992 roku przez Andrzeja Leppera, wyrosła z ruchu protestów rolników. Domagała się wsparcia dla rolnictwa i ochrony krajowych producentów.",
        'Partia "X" Stana Tymińskiego':
          "Partia założona w 1990 roku przez Stana Tymińskiego, biznesmena z Kanady i Peru, który startował w wyborach prezydenckich w 1990 roku. Miała charakter populistyczny.",
        "Polska Zjednoczona Partia Robotnicza":
          "Partia komunistyczna, rządząca Polską od 1948 do 1990 roku, w systemie jednopartyjnym. Rozwiązała się w styczniu 1990 roku, a jej następczynią została Socjaldemokracja Rzeczypospolitej Polskiej.",
        'Akcja Wyborcza "Solidarność"':
          "Koalicja prawicowych ugrupowań wokół związku NSZZ „Solidarność”, utworzona w 1996 roku, kierowana przez Mariana Krzaklewskiego. Po wyborach 1997 roku współrządziła z Unią Wolności.",
        "Porozumienie Centrum":
          "Partia centroprawicowa założona w 1990 roku przez Jarosława Kaczyńskiego, popierająca Lecha Wałęsę w wyborach prezydenckich. Odwoływała się do wartości chrześcijańskich i dekomunizacji.",
        "Kongres Liberalno-Demokratyczny":
          "Partia liberalna założona w 1988 roku w Gdańsku, z Donaldem Tuskiem i Januszem Lewandowskim wśród liderów. Postulowała gospodarkę wolnorynkową; w 1994 roku połączyła się z Unią Demokratyczną.",
      },
    },
  },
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
