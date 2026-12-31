// What the quality score of a quiz is counted from.
export interface QuizScoreInputs {
  completions?: number; // how many times the quiz was finished
  movedCompletions?: number; // those of them from the old site, which no rate or rating is counted from
  completionRate?: number; // finished / started, 0 to 1
  rating?: number; // the average mark takers gave it, 0 to 10
  publishedAt?: string; // ISO date it was first published
  boost?: number; // the multiplier of the administrators
}

// What a quiz is placed by in a list in the recommended order: its score and,
// between equal scores, its completions.
export interface QuizRanking {
  score: number;
  completions: number;
}
