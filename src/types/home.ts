export type QuizCategory = "electoral" | "social";

// What a publication about myPolitics is: a written article or a video.
export type HomePressKind = "article" | "video";

// A publication about myPolitics, as the "Piszą o nas" section of the home
// page lists it. The outlet and the headline are proper text, as the outlet
// published them: they are not translated. `date` is the ISO date of the
// publication (YYYY-MM-DD). The highlighted ones are the cards the section
// shows before "Wszystkie publikacje". An outlet without an official logo
// file has no `logoUrl`: its name under the headline is enough.
export interface HomePressEntry {
  outlet: string;
  logoUrl?: string;
  headline: string;
  date: string;
  url: string;
  kind: HomePressKind;
  isHighlighted?: boolean;
}
