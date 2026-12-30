import { QUIZ_LANDING_ROUTE_PATTERN } from "./page-transition";
import { PATHS } from "./paths";

// The pages where something moves by itself in a loop (`useLoopingMotion`)
// once they have loaded. The prerender cannot count what moves, so the footer
// takes from here where to hold the place of the stop-motion button.
export const LOOPING_MOTION_ROUTES: readonly string[] = [
  PATHS.home,
  PATHS.quizzes,
  QUIZ_LANDING_ROUTE_PATTERN,
  PATHS.edu,
  PATHS.howItWorks,
  PATHS.editorLanding,
  PATHS.editorLandingOrganisations,
  PATHS.editorLandingCreators,
  PATHS.editorLandingYouthCouncils,
  PATHS.editorLandingTeachers,
];
