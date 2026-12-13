import { IconTiles } from "../../IconTiles/IconTiles";
import type { IconGroupProps } from "./IconGroup.types";

// The icons of one group under its name.
export const IconGroup = ({ label, ...tiles }: IconGroupProps) => (
  <div role="group" aria-label={label} className="flex flex-col gap-2">
    <span className="text-sm leading-4.5 font-bold text-gi-primary/70">
      {label}
    </span>
    <IconTiles {...tiles} />
  </div>
);
