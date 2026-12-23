import type { QuizBundleColors } from "@/types/quiz-mock";

// TEMPORARY: the colours of the orientations of the old quizzes, as ids of
// the orientation palette (`ORIENTATION_PALETTE`, ids 1-13 light, 14-26
// middle, 27-39 dark, in hue order from red to pink, then 6 neutrals): first
// for the ones the old site gave none (#550) - the ideologies shown by their
// flags in 600-pytan and the types of man of test-meskosci - then in place of
// the old site's colours of every orientation drawn by an avatar (#775). An
// orientation drawn by its own image - the logo of a party, the photo of a
// candidate - keeps its colour. Each fits its orientation by association; no
// two orientations of one card are the same. A party whose image is a tile of
// the asset library has the colour of the tile instead (`party-tile-colors.ts`),
// so it has no entry here. A quiz made as a draft has an entry when its draft
// gives no colours. The bundle generators (`toQuizBundle`,
// `toDraftQuizBundle`) write them; read only by their tests.

export const TEMPORARY_ORIENTATION_COLORS: Record<string, QuizBundleColors> = {
  "600-pytan": {
    PARTY: {
      Minarchizm: 4, // the yellow of the libertarian flags
      Korwinizm: 35, // the navy of his party and his suits
      Marksizm: 14, // red
      Anarchoprymitywizm: 32, // the green-and-black flag
      Anarchokomunizm: 1, // the red-and-black flag, its red half
      "Anarchizm egoistyczny": 41, // a cold blue-black, the self alone
      Paleolibertarianizm: 30, // libertarian yellow, a darker, older shade
      Socjaldemokracja: 13, // the rose
      Socjalliberalizm: 2, // between the red of the left and liberal yellow
      "Klasyczny Liberalizm": 3, // liberal gold
      Agoryzm: 18, // the green of money, the market of its own
      Anarchizm: 42, // the black flag (the darkest neutral, 40, is Pro-gun's)
      "Socjalizm demokratyczny": 26, // a deeper rose
      "Konserwatywny liberalizm": 22, // conservative blue
      Mutualizm: 15, // the orange-and-black flag
      Anarchosyndykalizm: 28, // the red-and-black flag, darker than the anarcho-communist one
      "Socjalizm rynkowy": 16, // socialist red and the gold of the market
      "Narodowy kapitalizm": 34, // a sober dark blue of the state and capital
      Paleokonserwatyzm: 36, // conservative blue, the darkest and oldest
      Neokonserwatyzm: 9, // the lighter blue of American conservatism
      "Marksizm-leninizm": 27, // the dark red of the party
      Minarchosocjalizm: 29, // libertarian yellow turned towards red
      "Kapitalizm państwowy": 43, // the grey of state industry
      Stalinizm: 39, // the darkest red
      Hoppeanizm: 44, // a brown, dark gold
      "Monarcho-kapitalizm": 45, // the gold of the crown
      Socjalautorytaryzm: 37, // a deep authoritarian purple
      Liberałtarianizm: 17, // libertarian yellow, middle shade
      "Wolnościowy socjalizm rynkowy": 5, // the light green of a free market
      "Liberalizm amerykański": 21, // the blue of American liberals
      "Socjalizm chrześcijański": 11, // the purple of the liturgy
      "Chrześcijański komunizm": 24, // the same purple, deeper
      "Neoluddyzm (niegotowe)": 31, // the olive of nature over machines
      // The flags drawn by icons since the old pictures went (#775): the 57
      // flags of one card outnumber the 45 colours of the palette, so these
      // take the 12 colours left free and then repeat a colour of the flags
      // above, each at most twice on the card.
      Anarchokapitalizm: 4, // the yellow-and-black flag, its yellow half
      "Narodowy Socjalizm": 40, // the darkest neutral
      Faszyzm: 42, // the black of the shirts
      "Narodowy bolszewizm": 39, // the darkest red
      Dengizm: 16, // the red and gold of the Chinese flag
      Strasseryzm: 28, // the red and black of its flag
      Pinochetyzm: 25, // a magenta, the one colour left
      "Narodowy konserwatyzm": 36, // conservative blue, the darkest
      "Polski falangizm": 33, // the dark green of its banner
      Frankizm: 2, // the red and gold of the Spanish flag
      "Konserwatywny socjalizm": 20, // a teal between red and blue
      Ekofaszyzm: 6, // green
      "Konserwatyzm paternalistyczny": 9, // the light blue of its flag
      Liberalizm: 8, // liberal blue
      Neolibertarianizm: 23, // the indigo of its flag
      Anarchopacyfizm: 10, // a lavender, the soft colour of peace
      Trockizm: 1, // a light red of the Fourth International
      Socjallibertarianizm: 7, // a light teal
      "Lewicowy nacjonalizm": 27, // the dark red of the left
      "Opiekuńczy szowinizm": 38, // a dark plum
      "Socjalizm Gandhijski": 12, // the pink of its flag
      "Liberalny konserwatyzm": 22, // conservative blue
      "Narodowy syndykalizm": 44, // a brown
      "Konserwatyzm amerykański": 14, // Republican red
      "Narodowy anarchizm": 19, // green
      "Socjalizm XXI wieku (niegotowe)": 26, // a deep rose
      "Konserwatywny libertarianizm (niegotowe)": 17, // libertarian yellow
      "Autorytarny Libertarianizm (niegotowe)": 45, // gold
    },
  },
  "test-meskosci": {
    IDEOLOGY: {
      Zniewieścienie: 11,
      Męskość: 35,
      "Pogarda dla kobiet": 27,
      "Szacunek dla kobiet": 19,
      Rozpusta: 26,
      Czystość: 8,
      Uzależnienie: 42,
      Samokontrola: 17,
      Dżentelmen: 44,
      Incel: 43,
      "Biały rycerz": 9,
      Rogacz: 30,
      "Uliczny wojownik": 40,
      Pacyfista: 6,
      Prolife: 1,
    },
    PARTY: {
      Simp: 13, // pink, his devotion
      Mizogin: 14, // red, his hostility
      Galant: 3, // champagne gold, his elegance
      Dres: 5, // the neon of a tracksuit
      Spermiarz: 25, // magenta, his flirting
      Luzak: 7, // the teal of the sea, his calm
    },
  },
  // #780
  "wyborczy-2023": {
    IDEOLOGY: {
      Liberalizm: 17,
      Libertarianizm: 29,
      "Konserwatywny liberalizm": 21,
      Konserwatyzm: 35,
      Nacjonalizm: 36,
      Socjalliberalizm: 26,
      Socjaldemokracja: 14,
      Lewica: 14,
      Prawica: 22,
      "Gospodarcza lewica": 14,
      "Gospodarcza prawica": 22,
      "Obyczajowa lewica": 24,
      "Obyczajowa prawica": 20,
    },
  },
  // #781
  "warszawski-radar-wyborczy": {},
  // #782
  "eurowyborczy-2024": {
    IDEOLOGY: {
      "Pro-Euro": 22,
      Paneuropeizm: 20,
      Federalizm: 35,
      "Anty-Euro": 27,
      Eurosceptycyzm: 14,
    },
  },
  // #783
  "polityka-usa": {
    IDEOLOGY: {
      Leseferyzm: 19,
      Interwencjonizm: 14,
      Progresywizm: 24,
      Tradycjonalizm: 20,
      Ekologia: 18,
      Industrializm: 42,
      DSA: 27,
      "Libertarian Party": 17,
      "Green New Deal": 32,
    },
  },
  // #784
  "2137values": {},
  // #786
  "polskie-lata-90": {
    IDEOLOGY: {
      Socjalizm: 14,
      Kapitalizm: 19,
      Leseferyzm: 18,
      Regulacjonizm: 27,
      Anarchizm: 40,
      Autorytaryzm: 36,
      Pacyfizm: 8,
      Militaryzm: 29,
      Progresywizm: 24,
      Tradycjonalizm: 20,
      Nacjonalizm: 15,
      Kosmopolityzm: 21,
      "Pro-Zachód": 22,
      "Pro - Wschód": 39,
      Demokracja: 9,
      "Plan Balcerowicza": 17,
      Globalizm: 7,
      "Pro-Choice": 12,
      "Pro Gun": 41,
    },
  },
  // #787
  "kraje-starozytne": {
    IDEOLOGY: {
      "Rozwój Militarny": 40,
      "Rozwój gospodarczy": 17,
      Imperializm: 27,
      Pacyfizm: 8,
      "Pro-Rzymskość": 14,
      "Pro-Kartagińskość": 37,
      "Pro-Spartańskość": 29,
      "Pro-Ateńskość": 21,
    },
  },
  // #788
  "preferencje-muzyczne": {
    IDEOLOGY: {
      Boomeryzm: 28,
      Zoomeryzm: 25,
      Patriotyzm: 14,
      Internacjonalizm: 22,
      Radiówkowizm: 16,
      Koneseryzm: 32,
      Klasycyzm: 44,
      Nowomuzycyzm: 20,
      "Umcy-umcyzm": 26,
      Chillizm: 7,
      Częstosłuchacyzm: 21,
      Rzadkosłuchacyzm: 43,
      Discopolowiec: 13,
      Wojownik: 40,
      Kaseciarz: 41,
      Kolekcjoner: 23,
      "K-Popiara": 11,
    },
  },
  // #790
  filozoficzny: {
    IDEOLOGY: {
      Materializm: 44,
      Spirytyzm: 11,
      Egoizm: 17,
      Altruizm: 13,
      Idealizm: 9,
      Pragmatyzm: 41,
      Hedonizm: 14,
      Ascetyzm: 43,
      Nihilizm: 40,
      Moralizm: 35,
      Racjonalizm: 20,
      Romantyzm: 26,
      Sceptycyzm: 30,
      Absolutyzm: 37,
    },
  },
  // The old site's own colours, each as the nearest of the palette; an
  // orientation has the same colour as an ideology (an axis pole) and as a
  // party (the ranking).
  "orientacja-seksualna": {
    IDEOLOGY: {
      Homoseksualizm: 26, // the old pink
      Heteroseksualizm: 41, // the old blue-grey
      Biseksualizm: 22, // the old blue
      Aseksualizm: 24, // the old purple
      "Super Straight": 16, // the old orange
    },
    PARTY: {
      Homoseksualizm: 26,
      Heteroseksualizm: 41,
      Biseksualizm: 22,
      Aseksualizm: 24,
    },
  },
  // Its draft has no colours. Text stands on every one of them, so each is a
  // colour white text reads on (4.5:1).
  "local-government": {
    IDEOLOGY: {
      Decentralizm: 22, // the blue of the self-governing side
      Centralizm: 14, // the red of the state
      "Regionalizm i Metropolizacja": 38,
      "Unitaryzm i Równomierny rozwój": 29, // earth, the whole country alike
      "Silna Rada": 34,
      "Silny Wójt": 39,
      Partycypacja: 26, // the warm side, people
      Menedżeryzm: 41, // the cold side, steel
      "Demokracja bezpośrednia": 24,
      "Demokracja przedstawicielska": 42,
      Inkluzywność: 25,
      "Tradycyjna reprezentacja": 40, // the dark suit of a notable
      "Radykalna jawność": 44, // light, gold
      "Ochrona prywatności i sprawności": 36, // the dark, closed side
      "Nadzór prawny (Sądowy)": 35, // the navy of the law
      "Nadzór merytoryczny (Rządowy)": 27, // the dark red of the government
      Komunalizm: 23,
      "Subsydiarność rynkowa": 28,
    },
    IDENTITY: {
      "Lokalny Partycypator": 26, // as participation
      "Samorządowy Menedżer": 40, // graphite, business
      "Obywatelski Kontroler": 34, // clear water, transparency
      "Metropolitalny Wizjoner": 24, // violet, vision
      "Państwowiec-Legalista": 36, // the navy of the state and the law
      "Strażnik Wspólnoty": 29, // earth, home
    },
    VALUE: {
      "Radykalny Metropolita": 37,
      "Purysta Antykorupcyjny": 34, // clean water
      "Zwolennik Modelu z lat 1928–1939": 28, // sepia
      "Likwidator Powiatów": 40, // struck off the map
    },
  },
};
