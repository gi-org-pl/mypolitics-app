// The header as a thumbnail draws it: the grey band of the leader with an
// empty avatar ring, a line for the name and a shorter one under it. The
// sizes are those of the thumbnail before it is scaled down to half.
export const AddModuleHeaderDrawing = () => (
  <div
    data-testid="add-module-header-drawing"
    className="flex w-full items-center gap-4 rounded-2xl bg-gi-ash p-4"
  >
    <span className="size-13 shrink-0 rounded-full border-6 border-gi-dark-ash" />
    <span className="flex min-w-0 flex-1 flex-col gap-2">
      <span className="h-4 w-26 max-w-full rounded-full bg-gi-primary" />
      <span className="h-3 w-15 max-w-full rounded-full bg-gi-dark-ash" />
    </span>
  </div>
);
