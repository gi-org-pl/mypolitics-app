import { useSceneValue } from "@/utils/module-scene/useSceneValue";

const NOTHING: readonly string[] = [];

// The categories left out of the way. Once the last of them is back, nothing
// is changed any more.
export const useLeftOut = () => {
  const [ids, change] = useSceneValue<readonly string[] | undefined>(undefined);
  const leftOutIds = ids ?? NOTHING;

  const toggle = (categoryId: string) => {
    const next = leftOutIds.includes(categoryId)
      ? leftOutIds.filter((id) => id !== categoryId)
      : [...leftOutIds, categoryId];

    change(next.length > 0 ? next : undefined);
  };

  return { leftOutIds, isMoved: leftOutIds.length > 0, toggle };
};
