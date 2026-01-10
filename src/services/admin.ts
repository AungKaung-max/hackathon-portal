
import { coreApiClient } from "@/libs/axios/core-api-client";



export async function useAdminLogin(payload:any) {
  const response = await coreApiClient.post<APIMessageResponse>("/login", payload);
  return response.data.result;
}

