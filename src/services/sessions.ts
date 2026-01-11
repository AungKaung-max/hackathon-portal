import type { createSessionPayload } from "@/pages/sessions/schema/create-session.schema";
import type { ApiResponse } from "@/pages/sessions/schema/get-all-session.schema";

import { coreApiClient } from "@/libs/axios/core-api-client";

export async function createSession(payload: createSessionPayload) {
  const response = await coreApiClient.post<APIDataResponse<any>>("/sessions/create", payload);
  return response.data.result;
}

export async function getAllSessions() {
    const response = await coreApiClient.get<APIListResponse<ApiResponse>>("/sessions");
    return response.data.result;
}

export async function getAttendSession({ sessionId }: { sessionId: string }) {
  const response = await coreApiClient.post<APIDataResponse<any>>("/sessions/get", { sessionId });
  return response.data.result;
}

export async function deleteSession(sessionId: string) {
  const response = await coreApiClient.post<APIMessageResponse>("/sessions/delete", { sessionId });
  return response.data.result;
}

export async function updateSession(sessionId: string, payload: Partial<createSessionPayload>) {
  const response = await coreApiClient.post<APIMessageResponse>("/sessions/update", {
    sessionId,
    payload,
  });
  return response.data;
}
