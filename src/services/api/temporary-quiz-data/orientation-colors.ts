import type { QuizBundleColors } from "@/types/quiz-mock";

// TEMPORARY: the colours of the orientations of the old quizzes that the old
// site gave none (#550) - the ideologies shown by their flags in 600-pytan
// and the types of man of test-meskosci - as ids of the orientation palette
// (`ORIENTATION_PALETTE`, ids 1-13 light, 14-26 middle, 27-39 dark, in hue
// order from red to pink, then 6 neutrals). Each fits its orientation by
// association; no two in one quiz are the same. The bundle generator
// (`toQuizBundle`) writes them; read only by its test.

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
    },
  },
  "test-meskosci": {
    PARTY: {
      Simp: 13, // pink, his devotion
      Mizogin: 14, // red, his hostility
      Galant: 3, // champagne gold, his elegance
      Dres: 5, // the neon of a tracksuit
      Spermiarz: 25, // magenta, his flirting
      Luzak: 7, // the teal of the sea, his calm
    },
  },
};
