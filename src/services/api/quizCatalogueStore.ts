import { getQuizCatalogue } from "@/services/api/client/getQuizCatalogue";
import { getQuizCatalogueSnapshot } from "@/services/api/client/getQuizCatalogueSnapshot";
import { createQuizCatalogueStore } from "@/utils/quiz-list/createQuizCatalogueStore";

// The one store of the quizzes of the lists that the pages share.
export const quizCatalogueStore = createQuizCatalogueStore({
  load: getQuizCatalogue,
  loadSnapshot: getQuizCatalogueSnapshot,
});
