import { type MetaArgs, Navigate } from "react-router";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: ADMIN_HEAD, path: PATHS.admin, noIndex: true }, matches);

// /admin opens the quizzes that wait for a review.
export default function AdminIndexRoute() {
  return <Navigate to={PATHS.adminQuizzes()} replace />;
}
