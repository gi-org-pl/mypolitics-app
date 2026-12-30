import { msg } from "@lingui/core/macro";

import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type {
  LandingQuizOrientation,
  LandingQuizSpec,
} from "@/types/editor-landing";

// The example quizzes of the editor's landing pages. None of them is
// published: they show what each kind of author can make. Every persona's
// first quiz is written whole - questions, matching and axes - so that its
// results are computed by the app and its draft can be made in the ways section;
// the others are written as far as their cards need.

const identity = (
  id: string,
  name: string,
  color: string,
  icon: OrientationIconId,
): LandingQuizOrientation => ({ id, kind: "identity", name, color, icon });

const pole = (
  id: string,
  name: string,
  color: string,
  icon: OrientationIconId,
): LandingQuizOrientation => ({ id, kind: "pole", name, color, icon });

const idea = (
  id: string,
  name: string,
  color: string,
  icon: OrientationIconId,
): LandingQuizOrientation => ({ id, kind: "idea", name, color, icon });

// Teachers: a set book's characters as the result of a Polish lesson.
export const LALKA_QUIZ: LandingQuizSpec = {
  slug: "kim-jestes-w-lalce",
  title: "Kim jesteś w „Lalce”?",
  useCase: msg`Język polski: postać z lektury jako wynik, a potem rozmowa o tym, co kieruje bohaterami.`,
  orientations: [
    identity("wokulski", "Stanisław Wokulski", "#B5523B", "fa-coins"),
    identity("rzecki", "Ignacy Rzecki", "#3F78C1", "fa-book-open"),
    identity("izabela", "Izabela Łęcka", "#8E4FA8", "fa-crown"),
    identity("ochocki", "Julian Ochocki", "#2E9E8F", "fa-atom"),
    pole("serce", "Serce", "#D64550", "fa-heart"),
    pole("rozum", "Rozum", "#2A9CB8", "fa-lightbulb"),
    pole("marzenia", "Marzenia", "#F0A030", "fa-star"),
    pole("realizm", "Realizm", "#55606E", "fa-gear"),
  ],
  questions: [
    {
      text: "Dla miłości warto zaryzykować wszystko, co się zbudowało.",
      agree: ["wokulski", "serce"],
      disagree: ["ochocki", "rozum"],
    },
    {
      text: "Pozycja towarzyska mówi o człowieku więcej niż jego praca.",
      agree: ["izabela", "realizm"],
      disagree: ["wokulski", "ochocki"],
    },
    {
      text: "Nauka może zmienić świat bardziej niż polityka.",
      agree: ["ochocki", "rozum", "marzenia", "wokulski"],
      disagree: ["rzecki"],
    },
    {
      text: "Lepiej trzymać się sprawdzonych przyzwyczajeń, niż gonić za nowym.",
      agree: ["rzecki", "realizm"],
      disagree: ["ochocki", "marzenia"],
    },
    {
      text: "Wielkie idee w końcu zwyciężają.",
      agree: ["rzecki", "marzenia"],
      disagree: ["realizm"],
    },
    {
      text: "Pieniądze są po to, żeby spełniać marzenia.",
      agree: ["wokulski", "marzenia"],
      disagree: ["izabela", "rzecki"],
    },
    {
      text: "Ważne decyzje podejmuję raczej sercem niż głową.",
      agree: ["serce", "wokulski", "rzecki"],
      disagree: ["rozum", "ochocki", "izabela"],
    },
    {
      text: "Najważniejsze, żeby żyło się wygodnie i pięknie.",
      agree: ["izabela", "realizm"],
      disagree: ["ochocki", "marzenia"],
    },
  ],
  axes: [
    {
      id: "kierunek",
      name: "Czym się kierujesz?",
      start: "serce",
      end: "rozum",
    },
    {
      id: "postawa",
      name: "Na co stawiasz?",
      start: "marzenia",
      end: "realizm",
    },
  ],
};

const TEACHER_QUIZZES: LandingQuizSpec[] = [
  LALKA_QUIZ,
  {
    slug: "trojpodzial-wladzy",
    title: "Silny rząd czy silny parlament?",
    useCase: msg`WOS: każdy dostaje swój wynik i broni go w klasowej debacie o trójpodziale władzy.`,
    questionCount: 12,
    orientations: [
      identity("rzad", "Zwolennik rządu", "#55606E", "fa-shield-halved"),
      identity("parlament", "Parlamentarzysta", "#3F78C1", "fa-landmark"),
      identity("sady", "Strażnik konstytucji", "#8E4FA8", "fa-scale-balanced"),
      identity("obywatele", "Obywatel decyduje", "#E26A4A", "fa-check-to-slot"),
    ],
  },
  {
    slug: "zasady-naszej-szkoly",
    title: "Nasza szkoła, nasze zasady",
    useCase: msg`Godzina wychowawcza: telefony, oceny, dyżury - i rozmowa o tym, skąd się biorą różnice zdań.`,
    questionCount: 10,
    orientations: [
      identity("straznik", "Strażnik zasad", "#55606E", "fa-shield-halved"),
      identity("mediator", "Mediator", "#2A9CB8", "fa-dove"),
      identity("reformator", "Reformator", "#D9762B", "fa-bullhorn"),
      identity("indywidualista", "Indywidualista", "#F0A030", "fa-star"),
    ],
  },
  {
    slug: "miasto-wies-przedmiescie",
    title: "Miasto, wieś czy przedmieście?",
    useCase: msg`Geografia: wynik otwiera temat urbanizacji i tego, dlaczego ludzie się przeprowadzają.`,
    questionCount: 10,
    orientations: [
      identity("mieszczuch", "Mieszczuch", "#5C6BC0", "fa-bus"),
      identity("wies", "Mieszkaniec wsi", "#3E9B5B", "fa-wheat-awn"),
      identity("przedmiescie", "Fan przedmieść", "#C9A227", "fa-house"),
      identity("nomada", "Nomada", "#2A9CB8", "fa-globe"),
    ],
  },
];

// Organisations: a local campaign on the energy transition.
export const ENERGY_QUIZ: LandingQuizSpec = {
  slug: "energia-dla-gminy",
  title: "Skąd energia dla naszej gminy?",
  useCase: msg`Kampania lokalna: mieszkańcy sprawdzają, czy bliżej im do szybkiej transformacji, czy do ostrożnych zmian.`,
  orientations: [
    identity("prosument", "Prosument", "#C9A227", "fa-solar-panel"),
    identity("oszczedny", "Oszczędny praktyk", "#7A5C2E", "fa-coins"),
    identity("straznik", "Strażnik krajobrazu", "#3E9B5B", "fa-tree"),
    identity("innowator", "Innowator", "#2F6E9E", "fa-lightbulb"),
    pole("szybko", "Szybka transformacja", "#2A9CB8", "fa-wind"),
    pole("ostroznie", "Ostrożne zmiany", "#8A93A6", "fa-hourglass-half"),
    pole("gmina", "Decyduje gmina", "#3E9B5B", "fa-house"),
    pole("panstwo", "Decyduje państwo", "#55606E", "fa-landmark"),
  ],
  questions: [
    {
      text: "Gmina powinna dopłacać mieszkańcom do paneli słonecznych.",
      agree: ["prosument", "szybko"],
      disagree: ["oszczedny", "ostroznie"],
    },
    {
      text: "Wiatraki mogą stać bliżej domów, jeśli prąd będzie tańszy.",
      agree: ["innowator", "szybko", "prosument"],
      disagree: ["straznik", "ostroznie"],
    },
    {
      text: "O farmie wiatrowej w gminie powinni zdecydować mieszkańcy w referendum.",
      agree: ["gmina", "straznik"],
      disagree: ["panstwo"],
    },
    {
      text: "Najpierw ocieplanie budynków, dopiero potem nowe źródła energii.",
      agree: ["oszczedny", "ostroznie"],
      disagree: ["innowator"],
    },
    {
      text: "Gmina powinna mieć własną spółkę energetyczną.",
      agree: ["gmina", "innowator"],
      disagree: ["panstwo", "oszczedny"],
    },
    {
      text: "Zasady transformacji powinny być takie same w całym kraju.",
      agree: ["panstwo"],
      disagree: ["gmina", "straznik"],
    },
    {
      text: "Warto zapłacić więcej dziś, żeby za dziesięć lat rachunki były niższe.",
      agree: ["prosument", "szybko"],
      disagree: ["oszczedny"],
    },
    {
      text: "Krajobraz jest ważniejszy niż tańszy prąd.",
      agree: ["straznik", "ostroznie"],
      disagree: ["innowator", "prosument"],
    },
  ],
  axes: [
    { id: "tempo", name: "Tempo zmian", start: "szybko", end: "ostroznie" },
    { id: "decyzje", name: "Kto decyduje?", start: "gmina", end: "panstwo" },
  ],
};

const ORGANISATION_QUIZZES: LandingQuizSpec[] = [
  ENERGY_QUIZ,
  {
    slug: "jakim-jestes-wolontariuszem",
    title: "Jakim jesteś wolontariuszem?",
    useCase: msg`Rekrutacja: kandydat od razu widzi, w którym zespole się odnajdzie.`,
    questionCount: 10,
    orientations: [
      identity("organizator", "Organizator", "#D9762B", "fa-bullhorn"),
      identity("opiekun", "Opiekun", "#E26A4A", "fa-heart"),
      identity("ambasador", "Ambasador", "#2A9CB8", "fa-globe"),
      identity("ekspert", "Ekspert", "#3F78C1", "fa-book-open"),
    ],
  },
  {
    slug: "prywatnosc-czy-wygoda",
    title: "Prywatność czy wygoda?",
    useCase: msg`Warsztat o bezpieczeństwie w sieci: grupa porównuje wyniki i rozmawia o różnicach.`,
    questionCount: 12,
    orientations: [
      identity("straznik-danych", "Strażnik danych", "#55606E", "fa-lock"),
      identity("wygodny", "Wygodny użytkownik", "#2E9E8F", "fa-key"),
      identity("swiadomy", "Świadomy użytkownik", "#3F78C1", "fa-eye"),
      identity("otwarty", "Otwarta książka", "#F0A030", "fa-book-open"),
    ],
  },
  {
    slug: "jak-zyje-sie-w-dzielnicy",
    title: "Jak żyje się w Twojej dzielnicy?",
    useCase: msg`Na start projektu: uczestnicy sprawdzają, z czym przychodzą, a Wy wiecie, od czego zacząć rozmowę.`,
    questionCount: 14,
    orientations: [
      identity("spolecznik", "Sąsiad społecznik", "#3E9B5B", "fa-people-group"),
      identity("domator", "Domator", "#8C5A3C", "fa-house"),
      identity("nomada", "Miejski nomada", "#5C6BC0", "fa-bicycle"),
      identity("patriota", "Lokalny patriota", "#C9A227", "fa-location-dot"),
    ],
  },
];

// Creators: a history channel's quiz on the epochs of Polish literature.
export const EPOCHS_QUIZ: LandingQuizSpec = {
  slug: "romantyk-czy-pozytywista",
  title: "Romantyk czy pozytywista?",
  useCase: msg`Kanał o historii: widzowie dostają postawę z epoki i porównują się w komentarzach.`,
  orientations: [
    identity("romantyk", "Romantyk", "#8E4FA8", "fa-feather"),
    identity("pozytywista", "Pozytywista", "#2F6E9E", "fa-gear"),
    identity("sarmata", "Sarmata", "#B5523B", "fa-shield-halved"),
    identity("oswiecenie", "Człowiek oświecenia", "#F0A030", "fa-lightbulb"),
    pole("serce", "Serce", "#D64550", "fa-heart"),
    pole("rozum", "Rozum", "#2A9CB8", "fa-scale-balanced"),
    pole("tradycja", "Tradycja", "#8C5A3C", "fa-scroll"),
    pole("postep", "Postęp", "#2E9E8F", "fa-train"),
  ],
  questions: [
    {
      text: "Wielkie czyny zaczynają się od marzeń, a nie od planu.",
      agree: ["romantyk", "serce"],
      disagree: ["pozytywista", "rozum", "oswiecenie"],
    },
    {
      text: "Praca u podstaw zmienia więcej niż zrywy i manifesty.",
      agree: ["pozytywista", "rozum"],
      disagree: ["romantyk"],
    },
    {
      text: "Obyczaje przodków warto zachować, nawet gdy świat się zmienia.",
      agree: ["sarmata", "tradycja"],
      disagree: ["oswiecenie", "postep"],
    },
    {
      text: "Nauka i szkoła to najlepsza droga do lepszego życia.",
      agree: ["oswiecenie", "pozytywista", "postep"],
      disagree: ["sarmata"],
    },
    {
      text: "Honor jest ważniejszy niż wygoda.",
      agree: ["sarmata", "romantyk", "serce"],
      disagree: [],
    },
    {
      text: "Kolej i fabryki to dobra wiadomość dla wszystkich.",
      agree: ["pozytywista", "postep"],
      disagree: ["tradycja", "romantyk"],
    },
    {
      text: "Rozum powinien mieć ostatnie słowo także w sprawach obyczaju.",
      agree: ["oswiecenie", "rozum", "pozytywista"],
      disagree: ["sarmata", "tradycja"],
    },
    {
      text: "Wiersz potrafi poruszyć ludzi mocniej niż najlepszy argument.",
      agree: ["romantyk", "serce"],
      disagree: ["rozum"],
    },
  ],
  axes: [
    {
      id: "serce-rozum",
      name: "Serce czy rozum?",
      start: "serce",
      end: "rozum",
    },
    {
      id: "tradycja-postep",
      name: "Tradycja czy postęp?",
      start: "tradycja",
      end: "postep",
    },
  ],
};

const CREATOR_QUIZZES: LandingQuizSpec[] = [
  EPOCHS_QUIZ,
  {
    slug: "szkoly-ekonomii",
    title: "Jaka szkoła ekonomii jest Ci bliska?",
    useCase: msg`Profil o ekonomii: zamiast kolejnego wykładu widzowie dostają własny wynik.`,
    questionCount: 15,
    orientations: [
      identity("keynes", "Keynesista", "#3F78C1", "fa-chart-line"),
      identity("monetarysta", "Monetarysta", "#C9A227", "fa-coins"),
      identity("austriak", "Szkoła austriacka", "#8C5A3C", "fa-mountain"),
      identity("behawiorysta", "Ekonomista behawioralny", "#8E4FA8", "fa-eye"),
    ],
  },
  {
    slug: "wagonik-i-inne-dylematy",
    title: "Wagonik i inne dylematy",
    useCase: msg`Koło filozoficzne: etyka na przykładach, a w wyniku szkoła myślenia.`,
    questionCount: 12,
    orientations: [
      identity("utylitarysta", "Utylitarysta", "#2A9CB8", "fa-scale-balanced"),
      identity("deontolog", "Deontolog", "#55606E", "fa-scroll"),
      identity("cnoty", "Etyk cnót", "#3E9B5B", "fa-seedling"),
      identity("pragmatyk", "Pragmatyk", "#F0A030", "fa-compass"),
    ],
  },
  {
    slug: "jakim-jestes-mieszkancem-miasta",
    title: "Jakim jesteś mieszkańcem miasta?",
    useCase: msg`Blog o mieście: czytelnicy sprawdzają, jak chcą się po nim poruszać.`,
    questionCount: 10,
    orientations: [
      identity("rowerzysta", "Rowerzysta", "#2E9E8F", "fa-bicycle"),
      identity("kierowca", "Kierowca", "#5A5F6A", "fa-car"),
      identity("tramwaje", "Fan tramwajów", "#D64550", "fa-train"),
      identity("spacerowicz", "Spacerowicz", "#3E9B5B", "fa-tree"),
    ],
  },
];

// Youth councils: what young residents want before a consultation.
export const YOUTH_COUNCIL_QUIZ: LandingQuizSpec = {
  slug: "gmina-dla-mlodych",
  title: "Jaka gmina dla młodych?",
  useCase: msg`Przed konsultacjami: młodzi mieszkańcy sprawdzają, co jest dla nich najważniejsze.`,
  orientations: [
    identity("aktywista", "Aktywista", "#E26A4A", "fa-people-group"),
    identity("sportowiec", "Sportowiec", "#2E9E8F", "fa-fire"),
    identity("kultura", "Bywalec kultury", "#8E4FA8", "fa-star"),
    identity("ekolog", "Ekolog", "#3E9B5B", "fa-leaf"),
    pole("duze", "Duże inwestycje", "#D9762B", "fa-industry"),
    pole("male", "Małe projekty", "#2A9CB8", "fa-location-dot"),
    pole("rada", "Decyduje rada", "#55606E", "fa-landmark"),
    pole("mieszkancy", "Decydują mieszkańcy", "#3F78C1", "fa-check-to-slot"),
  ],
  questions: [
    {
      text: "Wolę jedną dużą halę sportową niż kilka małych boisk.",
      agree: ["sportowiec", "duze"],
      disagree: ["male"],
    },
    {
      text: "Młodzieżowe centrum kultury powinno być otwarte do późnego wieczoru.",
      agree: ["kultura", "aktywista"],
      disagree: [],
    },
    {
      text: "O połowie budżetu dla młodych powinni decydować sami młodzi w głosowaniu.",
      agree: ["mieszkancy", "aktywista"],
      disagree: ["rada"],
    },
    {
      text: "Rada młodzieżowa powinna decydować szybko, bez długich konsultacji.",
      agree: ["rada"],
      disagree: ["mieszkancy", "aktywista"],
    },
    {
      text: "Drzewa i zielone podwórka są ważniejsze niż nowe parkingi.",
      agree: ["ekolog", "male"],
      disagree: ["duze"],
    },
    {
      text: "Gmina powinna organizować więcej koncertów i festiwali dla młodych.",
      agree: ["kultura"],
      disagree: ["ekolog"],
    },
    {
      text: "Lepiej zrobić dziesięć małych projektów niż jeden duży.",
      agree: ["male", "aktywista"],
      disagree: ["duze", "sportowiec"],
    },
    {
      text: "Darmowy autobus dla uczniów to priorytet na najbliższy rok.",
      agree: ["ekolog", "mieszkancy"],
      disagree: ["duze"],
    },
  ],
  axes: [
    { id: "projekty", name: "Jakie projekty?", start: "duze", end: "male" },
    { id: "kto", name: "Kto decyduje?", start: "rada", end: "mieszkancy" },
  ],
};

const YOUTH_COUNCIL_QUIZZES: LandingQuizSpec[] = [
  YOUTH_COUNCIL_QUIZ,
  {
    slug: "wybory-do-mrm",
    title: "Wybory do rady: z kim Ci po drodze?",
    useCase: msg`Wybory do rady młodzieżowej: uczniowie sprawdzają, z kim z kandydatów mają najwięcej wspólnego.`,
    questionCount: 12,
    orientations: [
      identity("zuzanna", "Zuzanna K.", "#3F78C1", "fa-book-open"),
      identity("michal", "Michał W.", "#D9762B", "fa-fire"),
      identity("oliwia", "Oliwia P.", "#3E9B5B", "fa-leaf"),
      identity("kacper", "Kacper L.", "#8E4FA8", "fa-bullhorn"),
    ],
  },
  {
    slug: "budzet-dla-mlodych",
    title: "Na co wydać budżet dla młodych?",
    useCase: msg`Przed głosowaniem: każdy układa własny ranking zgłoszonych projektów.`,
    questionCount: 8,
    orientations: [
      idea("podworka", "Zielone podwórka", "#3E9B5B", "fa-leaf"),
      idea("silownia", "Siłownia pod chmurką", "#2E9E8F", "fa-fire"),
      idea("kino", "Kino letnie", "#8E4FA8", "fa-star"),
      idea("rowery", "Rowery miejskie", "#2A9CB8", "fa-bicycle"),
    ],
  },
  {
    slug: "komisje-rady",
    title: "Która komisja rady jest dla Ciebie?",
    useCase: msg`Nabór do rady: nowi członkowie od razu widzą, gdzie się przydadzą.`,
    questionCount: 10,
    orientations: [
      identity("komisja-kultury", "Komisja kultury", "#8E4FA8", "fa-star"),
      identity("komisja-sportu", "Komisja sportu", "#2E9E8F", "fa-fire"),
      identity("komisja-ekologii", "Komisja ekologii", "#3E9B5B", "fa-leaf"),
      identity(
        "komisja-edukacji",
        "Komisja edukacji",
        "#3F78C1",
        "fa-book-open",
      ),
    ],
  },
];

export const EDITOR_LANDING_QUIZZES = {
  teachers: TEACHER_QUIZZES,
  organisations: ORGANISATION_QUIZZES,
  creators: CREATOR_QUIZZES,
  youthCouncils: YOUTH_COUNCIL_QUIZZES,
};

// The general page shows each persona's first quiz, with a line that says
// whom it is for.
export const GENERAL_LANDING_QUIZZES: LandingQuizSpec[] = [
  {
    ...LALKA_QUIZ,
    useCase: msg`Dla nauczyciela: lekcja polskiego, na której wynikiem jest postać z lektury.`,
  },
  {
    ...YOUTH_COUNCIL_QUIZ,
    useCase: msg`Dla rady młodzieżowej: o co zapytać młodych przed konsultacjami w gminie.`,
  },
  {
    ...ENERGY_QUIZ,
    useCase: msg`Dla organizacji: lokalna kampania o tym, skąd gmina ma brać prąd.`,
  },
  {
    ...EPOCHS_QUIZ,
    useCase: msg`Dla twórcy: quiz kanału o historii, którym widzowie dzielą się w komentarzach.`,
  },
];
