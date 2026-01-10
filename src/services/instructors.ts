import type { GetAllInstructorsResponse } from "@/pages/instructors/schema/get-all-instructors.schema";
import type { RawInstructor } from "@/pages/instructors/schema/upload-instructors.schema";

import { coreApiClient } from "@/libs/axios/core-api-client";

export async function getAllInstructors() {
  const response = await coreApiClient.get<APIListResponse<GetAllInstructorsResponse>>("/teachers");
  return response.data.result;
}

export async function updateInstructor(instructorId: string, payload: Partial<{
  base64: string;
  fullName: string;
  position: string;
  description: string;
  phoneNumber: string;
  groupId: string;
}>) {
  const response = await coreApiClient.post<APIMessageResponse>("/teachers/update", {
    teacherId: instructorId,
    payload,
  });
  return response.data;
}

export async function createInstructor(payload: {
  fullName: string;
  position: string;
  description: string;
  phoneNumber: string;
  groupId: string;
}) {
  const response = await coreApiClient.post<APIMessageResponse>("/teachers/create", payload);
  return response.data;
}

export async function deleteInstructor(instructorId: string) {
  const response = await coreApiClient.post<APIMessageResponse>(`/teachers/delete`, {
    teacherId: instructorId,
  });
  return response.data;
}

export async function uploadInstructorsByBatch(payload: Array<RawInstructor>) {
  const response = await coreApiClient.post<APIMessageResponse>("/teachers/batch", {
    teachers: payload,
  });
  return response.data;
}
