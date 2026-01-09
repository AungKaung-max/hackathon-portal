import type { GetAllInstructorsResponse } from "@/pages/instructors/schema/get-all-instructors.schema";

import { coreApiClient } from "@/libs/axios/core-api-client";

export async function getAllInstructors() {
  const response = await coreApiClient.get<APIListResponse<GetAllInstructorsResponse>>("/teachers");
  return response.data.result;
}
