import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";

// Something on the page that moves by itself, which the button is there for.
export const LoopingPlace = () => {
  useLoopingMotion(true);

  return null;
};
