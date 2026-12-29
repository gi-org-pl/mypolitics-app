import { lazy, Suspense, useState } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";

import { getTellingDetails } from "../utils/getTellingDetails";
import type { QuizOrientationDetailsProps } from "./QuizOrientationDetails.types";
import { isDetailsDialogLoadError } from "./utils/isDetailsDialogLoadError";
import { loadDetailsDialog } from "./utils/loadDetailsDialog";

// `lazy` keeps what its download ended with, a failure too, so a failed one
// is replaced by a fresh `lazy` that downloads again.
const createDetailsDialog = () => lazy(loadDetailsDialog);

// The dialog of the orientation that is open, downloaded the first time one
// is. When the download fails - offline, or a new release removed the file -
// nothing opens and the page stays as it was; the next press downloads again.
// An error inside the dialog goes on to the error screen of the route.
export const QuizOrientationDetails = ({
  orientation,
  onClose,
}: QuizOrientationDetailsProps) => {
  const [DetailsDialog, setDetailsDialog] = useState(createDetailsDialog);
  const [dialogError, setDialogError] = useState<{ error: unknown }>();
  const details = getTellingDetails(orientation);

  const handleError = (error: unknown) => {
    if (isDetailsDialogLoadError(error)) {
      onClose();
      setDetailsDialog(createDetailsDialog);
    } else {
      setDialogError({ error });
    }
  };

  if (dialogError) throw dialogError.error;
  if (!orientation || !details) return null;

  return (
    <ErrorBoundary onError={handleError}>
      <Suspense fallback={null}>
        <DetailsDialog
          orientation={orientation}
          details={details}
          isOpen
          onClose={onClose}
        />
      </Suspense>
    </ErrorBoundary>
  );
};
