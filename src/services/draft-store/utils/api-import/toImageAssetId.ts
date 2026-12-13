// The id of the asset a quiz read from the API gets for its logo or its
// banner: made from the quiz's id, so reading the same quiz again gives the
// same draft. Its last six digits say which image it is.
export const toImageAssetId = (surveyId: string, image: number): string =>
  `${surveyId.toLowerCase().slice(0, 30)}${image.toString(16).padStart(6, "0")}`;
