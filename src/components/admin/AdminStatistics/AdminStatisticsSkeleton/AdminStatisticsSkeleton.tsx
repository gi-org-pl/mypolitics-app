import { useLingui } from "@lingui/react/macro";

const TILES = ["total", "month", "week", "day"];

// The place of the statistics while they are read.
export const AdminStatisticsSkeleton = () => {
  const { t } = useLingui();

  return (
    <div
      role="status"
      aria-label={t`Wczytujemy statystyki`}
      className="flex animate-pulse flex-col gap-2 motion-reduce:animate-none md:gap-3"
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {TILES.map((tile) => (
          <div key={tile} className="h-22.5 rounded-[20px] bg-gi-ash" />
        ))}
      </div>
      <div className="h-68 rounded-[20px] bg-gi-ash md:h-82" />
    </div>
  );
};
