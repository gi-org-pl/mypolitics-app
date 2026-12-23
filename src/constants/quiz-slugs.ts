import { HERO_ADDRESS } from "./redirects";

// The rules of the API for the slugs of a quiz
// (mypolitics-survey-producer-api #551): lower-case letters a-z and digits
// in words joined by single hyphens, at most 100 characters, at most 10 per
// quiz. A slug shaped like a quiz identifier, or one of the words of the
// other one-segment survey addresses of the API, is refused. The app reserves
// one more, the standing address of the quiz in the hero, which never opens a
// quiz of its own.
export const QUIZ_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const QUIZ_SLUG_MAX_LENGTH = 100;

export const MAX_QUIZ_SLUGS = 10;

export const RESERVED_QUIZ_SLUGS: readonly string[] = [
  "all",
  "review-queue",
  HERO_ADDRESS,
];

// The shape of an identifier of the API, in any letter case. The API reads
// such an address as an identifier, never as a slug.
export const QUIZ_ID_SHAPE = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
