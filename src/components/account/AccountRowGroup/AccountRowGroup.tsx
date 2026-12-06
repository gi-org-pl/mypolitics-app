import type { AccountRowGroupProps } from "./AccountRowGroup.types";

// A group of rows of the account page: its name as a heading over a white
// card - the card of the account menu - with a hairline between the rows.
export const AccountRowGroup = ({ title, children }: AccountRowGroupProps) => (
  <section className="flex flex-col gap-2">
    <h2 className="px-1 text-lg leading-7 font-bold text-gi-primary">
      {title}
    </h2>
    <div className="flex flex-col divide-y divide-gi-ash rounded-3xl border border-gi-dark-ash bg-white">
      {children}
    </div>
  </section>
);
