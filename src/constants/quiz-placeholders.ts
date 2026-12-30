// How many skeletons of quiz cards hold the place of each list while its
// quizzes are read: about what the first screen shows. They follow no list -
// how many quizzes there are is known only once they are read. The grid of
// the home page is always full (`HOME_GRID_LENGTH`).
// The sections above that grid move it when they turn out shorter or taller
// than their skeletons, so `hero` and `featured` are what the home page has:
// one quiz tagged for the hero and two featured. They change together with the
// tags, and so do the texts that size their skeletons.
export const QUIZ_PLACEHOLDER_COUNTS = {
  hero: 1,
  featured: 2,
  list: 6,
  eduProgramme: 3,
  eduPartners: 3,
} as const;

// The cards of /edu: their names are whole sentences, which take three lines
// on a tile, and their facts are the questions and the minutes.
export const EDU_PLACEHOLDER_TITLE_LINES = 3;
export const EDU_PLACEHOLDER_CHIP_COUNT = 2;
