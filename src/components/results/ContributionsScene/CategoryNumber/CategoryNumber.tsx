import { TINT_CLASS_NAME } from "@/constants/motion";
import type { ResolvedCategoryArrow } from "@/types/results";

interface CategoryNumberProps {
  arrow: Pick<ResolvedCategoryArrow, "number" | "color">;
  isMuted?: boolean; // its category is left out of the way. Default false
}

// The number of a category in its colour, the same on the map, beside the
// category's name and on the answers of that category.
export const CategoryNumber = ({
  arrow,
  isMuted = false,
}: CategoryNumberProps) => (
  <span
    aria-hidden="true"
    data-testid="category-number"
    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white ${TINT_CLASS_NAME}`}
    style={{
      backgroundColor: isMuted ? "var(--gi-dark-gray)" : arrow.color,
    }}
  >
    {arrow.number}
  </span>
);
