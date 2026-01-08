import { coreApiClient } from "@/libs/axios/core-api-client";
import type { createSessionPayload } from "@/pages/sessions/schema/create-session.schema";

export async function createSession(payload: createSessionPayload) {
    const response = await coreApiClient.post<APIDataResponse<any>>("/sessions/create", payload);
    return response.data.result;
}