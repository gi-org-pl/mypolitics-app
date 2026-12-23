import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import type { Orientation } from "@/types/orientation";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { QuizOrientationDetails } from "./QuizOrientationDetails";
import { DETAILS_DIALOG_LOAD_ERROR } from "./QuizOrientationDetails.constants";
import { loadDetailsDialog } from "./utils/loadDetailsDialog";

vi.mock("./utils/loadDetailsDialog", () => ({ loadDetailsDialog: vi.fn() }));

// Stands for the dialog: what the real one shows is tested on it.
const Dialog = ({
  details,
  onClose,
}: {
  details: { shortText?: string };
  onClose: () => void;
}) => (
  <div role="dialog">
    {details.shortText}
    <button type="button" onClick={onClose}>
      close
    </button>
  </div>
);

const load = vi.mocked(loadDetailsDialog);
const resolveWith = (dialog: unknown) =>
  ({ default: dialog }) as Awaited<ReturnType<typeof loadDetailsDialog>>;

const realist = createOrientation("a", "Realista", {
  description: "Liczy się skutek.",
});

const Page = ({ orientation }: { orientation: Orientation }) => {
  const [open, setOpen] = useState<Orientation>();

  return (
    <>
      <button type="button" onClick={() => setOpen(orientation)}>
        open
      </button>
      <QuizOrientationDetails
        orientation={open}
        onClose={() => setOpen(undefined)}
      />
    </>
  );
};

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("QuizOrientationDetails", () => {
  beforeEach(() => {
    load.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("downloads the dialog only when an orientation is opened, and closes it", async () => {
    load.mockResolvedValue(resolveWith(Dialog));
    render(<Page orientation={realist} />);
    expect(load).not.toHaveBeenCalled();

    press("open");
    expect(await screen.findByRole("dialog")).toHaveTextContent(
      "Liczy się skutek.",
    );
    press("close");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens nothing for an orientation with nothing to read", () => {
    render(<Page orientation={createOrientation("a", "Realista")} />);

    press("open");

    expect(load).not.toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("leaves the page as it was when the download fails, and tries again at the next press", async () => {
    load
      .mockRejectedValueOnce(new Error(DETAILS_DIALOG_LOAD_ERROR))
      .mockResolvedValue(resolveWith(Dialog));
    render(<Page orientation={realist} />);

    press("open");
    await waitFor(() => expect(console.error).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    press("open");
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("passes an error inside the dialog on", async () => {
    const onError = vi.fn();
    const error = new Error("inside");
    load.mockResolvedValue(
      resolveWith(() => {
        throw error;
      }),
    );
    render(
      <ErrorBoundary onError={onError}>
        <Page orientation={realist} />
      </ErrorBoundary>,
    );

    press("open");

    await waitFor(() => expect(onError).toHaveBeenCalledWith(error));
  });
});
