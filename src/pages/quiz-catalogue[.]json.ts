import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";

// The quizzes of the lists as the API had them when the site was built,
// written out as `/quiz-catalogue.json`: what the app shows until the API
// answers on a page that did not come with them, and when it does not
// answer. It holds `null` when the build could not read them.
export const loader = async () => Response.json(await quizCatalogueLoader());
