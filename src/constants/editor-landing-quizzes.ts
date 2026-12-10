import { msg } from "@lingui/core/macro";

import type {
  LandingQuizOrientation,
  LandingQuizSpec,
} from "@/types/editor-landing";

// The example quizzes of the editor's landing pages. None of them is
// published: they show what each kind of author can make. Every persona's
// first quiz is written whole - questions, matching and axes - so that its
// results are computed by the app and its draft fills the editor's steps;
// the others are written as far as their cards need.

const identity = (
  id: string,
  name: string,
  color: string,
  symbol: string,
): LandingQuizOrientation => ({ id, kind: "identity", name, color, symbol });

const pole = (
  id: string,
  name: string,
  color: string,
  symbol: string,
): LandingQuizOrientation => ({ id, kind: "pole", name, color, symbol });

const idea = (
  id: string,
  name: string,
  color: string,
  symbol: string,
): LandingQuizOrientation => ({ id, kind: "idea", name, color, symbol });

// Teachers: a set book's characters as the result of a Polish lesson.
export const LALKA_QUIZ: LandingQuizSpec = {
  slug: "kim-jestes-w-lalce",
  title: "Kim jesteś w „Lalce”?",
  useCase: msg`Język polski: postać z lektury jako wynik, a potem rozmowa o tym, co kieruje bohaterami.`,
  orientations: [
    identity("wokulski", "Stanisław Wokulski", "#B5523B", "coin"),
    identity("rzecki", "Ignacy Rzecki", "#3F78C1", "book"),
    identity("izabela", "Izabela Łęcka", "#8E4FA8", "crown"),
    identity("ochocki", "Julian Ochocki", "#2E9E8F", "atom"),
    pole("serce", "Serce", "#D64550", "heart"),
    pole("rozum", "Rozum", "#2A9CB8", "bulb"),
    pole("marzenia", "Marzenia", "#F0A030", "star"),
    pole("realizm", "Realizm", "#55606E", "gear"),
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
      agree: ["ochocki", "rozum", "marzenia"],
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
      disagree: ["izabela"],
    },
    {
      text: "Ważne decyzje podejmuję raczej sercem niż głową.",
      agree: ["serce", "wokulski", "rzecki"],
      disagree: ["rozum", "ochocki"],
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
      identity("rzad", "Zwolennik rządu", "#55606E", "shield"),
      identity("parlament", "Parlamentarzysta", "#3F78C1", "parliament"),
      identity("sady", "Strażnik konstytucji", "#8E4FA8", "scales"),
      identity("obywatele", "Obywatel decyduje", "#E26A4A", "ballot"),
    ],
  },
  {
    slug: "zasady-naszej-szkoly",
    title: "Nasza szkoła, nasze zasady",
    useCase: msg`Godzina wychowawcza: telefony, oceny, dyżury - i rozmowa o tym, skąd się biorą różnice zdań.`,
    questionCount: 10,
    orientations: [
      identity("straznik", "Strażnik zasad", "#55606E", "shield"),
      identity("mediator", "Mediator", "#2A9CB8", "dove"),
      identity("reformator", "Reformator", "#D9762B", "megaphone"),
      identity("indywidualista", "Indywidualista", "#F0A030", "star"),
    ],
  },
  {
    slug: "miasto-wies-przedmiescie",
    title: "Miasto, wieś czy przedmieście?",
    useCase: msg`Geografia: wynik otwiera temat urbanizacji i tego, dlaczego ludzie się przeprowadzają.`,
    questionCount: 10,
    orientations: [
      identity("mieszczuch", "Mieszczuch", "#5C6BC0", "bus"),
      identity("wies", "Mieszkaniec wsi", "#3E9B5B", "wheat"),
      identity("przedmiescie", "Fan przedmieść", "#C9A227", "house"),
      identity("nomada", "Nomada", "#2A9CB8", "globe"),
    ],
  },
];

// Organisations: a local campaign on the energy transition.
export const ENERGY_QUIZ: LandingQuizSpec = {
  slug: "energia-dla-gminy",
  title: "Jaka energia dla naszej gminy?",
  useCase: msg`Kampania lokalna: mieszkańcy sprawdzają, czy bliżej im do szybkiej transformacji, czy do ostrożnych zmian.`,
  orientations: [
    identity("prosument", "Prosument", "#C9A227", "solar"),
    identity("oszczedny", "Oszczędny praktyk", "#7A5C2E", "coin"),
    identity("straznik", "Strażnik krajobrazu", "#3E9B5B", "tree"),
    identity("innowator", "Innowator", "#2F6E9E", "bulb"),
    pole("szybko", "Szybka transformacja", "#2A9CB8", "turbine"),
    pole("ostroznie", "Ostrożne zmiany", "#8A93A6", "hourglass"),
    pole("gmina", "Decyduje gmina", "#3E9B5B", "house"),
    pole("panstwo", "Decyduje państwo", "#55606E", "parliament"),
  ],
  questions: [
    {
      text: "Gmina powinna dopłacać mieszkańcom do paneli słonecznych.",
      agree: ["prosument", "szybko"],
      disagree: ["oszczedny", "ostroznie"],
    },
    {
      text: "Wiatraki mogą stać bliżej domów, jeśli prąd będzie tańszy.",
      agree: ["innowator", "szybko"],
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
      disagree: ["gmina"],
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
      identity("organizator", "Organizator", "#D9762B", "megaphone"),
      identity("opiekun", "Opiekun", "#E26A4A", "heart"),
      identity("ambasador", "Ambasador", "#2A9CB8", "globe"),
      identity("ekspert", "Ekspert", "#3F78C1", "book"),
    ],
  },
  {
    slug: "prywatnosc-czy-wygoda",
    title: "Prywatność czy wygoda?",
    useCase: msg`Warsztat o bezpieczeństwie w sieci: grupa porównuje wyniki i rozmawia o różnicach.`,
    questionCount: 12,
    orientations: [
      identity("straznik-danych", "Strażnik danych", "#55606E", "padlock"),
      identity("wygodny", "Wygodny użytkownik", "#2E9E8F", "key"),
      identity("swiadomy", "Świadomy użytkownik", "#3F78C1", "eye"),
      identity("otwarty", "Otwarta książka", "#F0A030", "book"),
    ],
  },
  {
    slug: "jak-zyje-sie-w-dzielnicy",
    title: "Jak żyje się w Twojej dzielnicy?",
    useCase: msg`Na start projektu: uczestnicy sprawdzają, z czym przychodzą, a Wy wiecie, od czego zacząć rozmowę.`,
    questionCount: 14,
    orientations: [
      identity("spolecznik", "Sąsiad społecznik", "#3E9B5B", "people"),
      identity("domator", "Domator", "#8C5A3C", "house"),
      identity("nomada", "Miejski nomada", "#5C6BC0", "bicycle"),
      identity("patriota", "Lokalny patriota", "#C9A227", "pin"),
    ],
  },
];

// Creators: a history channel's quiz on the epochs of Polish literature.
export const EPOCHS_QUIZ: LandingQuizSpec = {
  slug: "romantyk-czy-pozytywista",
  title: "Romantyk czy pozytywista?",
  useCase: msg`Kanał o historii: widzowie dostają postawę z epoki i porównują się w komentarzach.`,
  orientations: [
    identity("romantyk", "Romantyk", "#8E4FA8", "feather"),
    identity("pozytywista", "Pozytywista", "#2F6E9E", "gear"),
    identity("sarmata", "Sarmata", "#B5523B", "shield"),
    identity("oswiecenie", "Człowiek oświecenia", "#F0A030", "bulb"),
    pole("serce", "Serce", "#D64550", "heart"),
    pole("rozum", "Rozum", "#2A9CB8", "scales"),
    pole("tradycja", "Tradycja", "#8C5A3C", "scroll"),
    pole("postep", "Postęp", "#2E9E8F", "train"),
  ],
  questions: [
    {
      text: "Wielkie czyny zaczynają się od marzeń, a nie od planu.",
      agree: ["romantyk", "serce"],
      disagree: ["pozytywista", "rozum"],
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
      disagree: ["pozytywista"],
    },
    {
      text: "Kolej i fabryki to dobra wiadomość dla wszystkich.",
      agree: ["pozytywista", "postep"],
      disagree: ["tradycja", "romantyk"],
    },
    {
      text: "Rozum powinien mieć ostatnie słowo także w sprawach obyczaju.",
      agree: ["oswiecenie", "rozum"],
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
      identity("keynes", "Keynesista", "#3F78C1", "chart"),
      identity("monetarysta", "Monetarysta", "#C9A227", "coin"),
      identity("austriak", "Szkoła austriacka", "#8C5A3C", "mountain"),
      identity("behawiorysta", "Ekonomista behawioralny", "#8E4FA8", "eye"),
    ],
  },
  {
    slug: "wagonik-i-inne-dylematy",
    title: "Wagonik i inne dylematy",
    useCase: msg`Koło filozoficzne: etyka na przykładach, a w wyniku szkoła myślenia.`,
    questionCount: 12,
    orientations: [
      identity("utylitarysta", "Utylitarysta", "#2A9CB8", "scales"),
      identity("deontolog", "Deontolog", "#55606E", "scroll"),
      identity("cnoty", "Etyk cnót", "#3E9B5B", "olive"),
      identity("pragmatyk", "Pragmatyk", "#F0A030", "compass"),
    ],
  },
  {
    slug: "jakim-jestes-mieszkancem-miasta",
    title: "Jakim jesteś mieszkańcem miasta?",
    useCase: msg`Blog o mieście: czytelnicy sprawdzają, jak chcą się po nim poruszać.`,
    questionCount: 10,
    orientations: [
      identity("rowerzysta", "Rowerzysta", "#2E9E8F", "bicycle"),
      identity("kierowca", "Kierowca", "#5A5F6A", "car"),
      identity("tramwaje", "Fan tramwajów", "#D64550", "train"),
      identity("spacerowicz", "Spacerowicz", "#3E9B5B", "tree"),
    ],
  },
];

// Youth councils: what young residents want before a consultation.
export const YOUTH_COUNCIL_QUIZ: LandingQuizSpec = {
  slug: "gmina-dla-mlodych",
  title: "Jaka gmina dla młodych?",
  useCase: msg`Przed konsultacjami: młodzi mieszkańcy sprawdzają, co jest dla nich najważniejsze.`,
  orientations: [
    identity("aktywista", "Aktywista", "#E26A4A", "people"),
    identity("sportowiec", "Sportowiec", "#2E9E8F", "flame"),
    identity("kultura", "Bywalec kultury", "#8E4FA8", "star"),
    identity("ekolog", "Ekolog", "#3E9B5B", "leaf"),
    pole("duze", "Duże inwestycje", "#D9762B", "factory"),
    pole("male", "Małe projekty", "#2A9CB8", "pin"),
    pole("rada", "Decyduje rada", "#55606E", "parliament"),
    pole("mieszkancy", "Decydują mieszkańcy", "#3F78C1", "ballot"),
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
      identity("zuzanna", "Zuzanna K.", "#3F78C1", "book"),
      identity("michal", "Michał W.", "#D9762B", "flame"),
      identity("oliwia", "Oliwia P.", "#3E9B5B", "leaf"),
      identity("kacper", "Kacper L.", "#8E4FA8", "megaphone"),
    ],
  },
  {
    slug: "budzet-dla-mlodych",
    title: "Na co wydać budżet dla młodych?",
    useCase: msg`Przed głosowaniem: każdy układa własny ranking zgłoszonych projektów.`,
    questionCount: 8,
    orientations: [
      idea("podworka", "Zielone podwórka", "#3E9B5B", "leaf"),
      idea("silownia", "Siłownia pod chmurką", "#2E9E8F", "flame"),
      idea("kino", "Kino letnie", "#8E4FA8", "star"),
      idea("rowery", "Rowery miejskie", "#2A9CB8", "bicycle"),
    ],
  },
  {
    slug: "komisje-rady",
    title: "Która komisja rady jest dla Ciebie?",
    useCase: msg`Nabór do rady: nowi członkowie od razu widzą, gdzie się przydadzą.`,
    questionCount: 10,
    orientations: [
      identity("komisja-kultury", "Komisja kultury", "#8E4FA8", "star"),
      identity("komisja-sportu", "Komisja sportu", "#2E9E8F", "flame"),
      identity("komisja-ekologii", "Komisja ekologii", "#3E9B5B", "leaf"),
      identity("komisja-edukacji", "Komisja edukacji", "#3F78C1", "book"),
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
