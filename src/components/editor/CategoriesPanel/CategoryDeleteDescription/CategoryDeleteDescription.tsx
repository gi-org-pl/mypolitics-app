import { Plural, Trans } from "@lingui/react/macro";

import type { CategoryDeleteDescriptionProps } from "./CategoryDeleteDescription.types";

// What deleting a category does, in the confirmation: how many questions and
// axes it has, and that they stay, without a category.
export const CategoryDeleteDescription = ({
  questionCount,
  axisCount,
}: CategoryDeleteDescriptionProps) => {
  if (questionCount === 0 && axisCount === 0) {
    return <Trans>Nie ma w niej pytań ani osi.</Trans>;
  }

  return (
    <>
      {questionCount > 0 && (
        <Plural
          value={questionCount}
          one="Ma # pytanie."
          few="Ma # pytania."
          many="Ma # pytań."
          other="Ma # pytania."
        />
      )}{" "}
      {axisCount > 0 && (
        <Plural
          value={axisCount}
          one="Należy do niej # oś."
          few="Należą do niej # osie."
          many="Należy do niej # osi."
          other="Należy do niej # osi."
        />
      )}{" "}
      {axisCount === 0 ? (
        <Trans>Pytania zostaną, ale bez kategorii - wybierzesz im nową.</Trans>
      ) : questionCount === 0 ? (
        <Trans>Osie zostaną, ale bez kategorii.</Trans>
      ) : (
        <Trans>
          Pytania i osie zostaną, ale bez kategorii - wybierzesz im nową.
        </Trans>
      )}
    </>
  );
};
