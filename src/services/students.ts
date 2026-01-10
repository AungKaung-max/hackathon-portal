import type { GetAllStudentsResponse } from "@/pages/students/schema/get-all-students.schema";
import type { UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { coreApiClient } from "@/libs/axios/core-api-client";

export async function getAllStudents() {
  const response = await coreApiClient.get<APIListResponse<GetAllStudentsResponse>>("/students");
  return response.data.result;
}

export async function uploadStudentsByBatch(payload: UploadStudentsPayload[]) {
  const response = await coreApiClient.post<APIMessageResponse>("/students/create-by-batch", {
    groups: payload,
  });
  return response.data;
}

export async function updateStudent(studentId: string, payload: Partial<{
  base64: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  status: string;
  groupId: string;
}>) {
  const response = await coreApiClient.post<APIMessageResponse>("/students/update", {
    studentId,
    payload,
  });
  return response.data;
}

export async function createStudent(payload: {
  fullName: string;
  email: string;
  phoneNumber: string;
  status: string;
  groupId: string;
}) {
  const response = await coreApiClient.post<APIMessageResponse>("/students/create", payload);
  return response.data;
}

export async function deleteStudent(studentId: string) {
  const response = await coreApiClient.post<APIMessageResponse>(`/students/delete`, {
    studentId,
  });
  return response.data;
}
