import { useSearchParams } from "react-router";

import { STATISTICS_TYPE_OPTIONS } from "@/constants/admin-statistics";
import { QUERY_PARAMS } from "@/constants/query-params";
import type { StatisticsType } from "@/types/admin-statistics";

// The type the statistics are narrowed to, kept in the address
// (?type=official); every quiz needs no parameter.
export const useStatisticsType = () => {
  const [params, setParams] = useSearchParams();
  const asked = params.get(QUERY_PARAMS.adminType)?.toUpperCase();

  return {
    type:
      STATISTICS_TYPE_OPTIONS.find(({ value }) => value === asked)?.value ??
      "all",
    setType: (type: StatisticsType) =>
      setParams(
        type === "all" ? {} : { [QUERY_PARAMS.adminType]: type.toLowerCase() },
        { preventScrollReset: true },
      ),
  };
};
