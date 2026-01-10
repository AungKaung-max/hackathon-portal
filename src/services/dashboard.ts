

import { coreApiClient } from "@/libs/axios/core-api-client";
import type { DashboardData } from "@/pages/home/schema/get-all-dashboard.schema";

export async function getAllInformations() {
  const response = await coreApiClient.get<APIDataResponse<DashboardData>>("/dashboard/summary");
  return response.data.result;
}

