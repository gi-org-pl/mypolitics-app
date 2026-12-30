interface CategoryNumberProps {
  number: number | null;
  color: string; // a CSS colour, the category's
}

// The number of a category in its colour, the same on the map and beside the
// category's name.
export const CategoryNumber = ({ number, color }: CategoryNumberProps) => (
  <span
    aria-hidden="true"
    data-testid="category-number"
    className="flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] leading-none font-bold text-white"
    style={{ backgroundColor: color }}
  >
    {number}
  </span>
);
