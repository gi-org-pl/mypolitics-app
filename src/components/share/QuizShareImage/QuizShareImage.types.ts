export interface QuizShareImageProps {
  // The name of the quiz, translated.
  name: string;
  // What the quiz is about, translated.
  description: string;
  // The myPolitics logo as a data address: the image is drawn outside the
  // browser, where an address of the site cannot be fetched.
  logoSrc: string;
  // The host of the site, shown at the bottom (`mypolitics.pl`).
  host: string;
  // The short set of signs of each programme that paid for the quiz, as data
  // addresses like the logo.
  fundingSets?: string[];
}
