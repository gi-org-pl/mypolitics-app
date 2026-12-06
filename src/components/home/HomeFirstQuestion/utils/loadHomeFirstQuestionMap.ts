// Downloads the map of the result: a chunk of its own, so the home page draws
// the question without the map's code. The bundler keeps the download, so a
// second call - the preload, then the lazy component - downloads nothing.
export const loadHomeFirstQuestionMap = () =>
  import("../HomeFirstQuestionMap/HomeFirstQuestionMap").then(
    ({ HomeFirstQuestionMap }) => ({ default: HomeFirstQuestionMap }),
  );
