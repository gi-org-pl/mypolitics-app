import { useLingui } from "@lingui/react/macro";

// The sample statements of a scene that speak for one orientation, whatever
// the quiz is about.
export const useSampleStatements = (): ((name: string) => string[]) => {
  const { t } = useLingui();

  return (name) => [
    t`„${name}” to coś dla mnie.`,
    t`W tej sprawie rację ma „${name}”.`,
    t`Częściej przekonuje mnie „${name}”.`,
  ];
};
