import { Link } from "react-router";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import type { AuthDoneCardProps } from "./AuthDoneCard.types";

// The end of an e-mail link's page: what happened, and one way on - a link
// drawn as the main button of the cards ("Zaloguj się").
export const AuthDoneCard = ({
  heading,
  description,
  actionLabel,
  to,
}: AuthDoneCardProps) => (
  <AuthCard heading={heading} description={description} headingLevel={1}>
    <Link
      to={to}
      className={`flex h-12 w-full items-center justify-center rounded-full bg-gi-primary px-3.75 text-base leading-none font-bold text-white hover:bg-gi-primary/90 ${FOCUS_CLASS_NAME}`}
    >
      {actionLabel}
    </Link>
  </AuthCard>
);
