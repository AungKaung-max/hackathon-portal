import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { getAllStudents, updateStudent, uploadStudentsByBatch } from "@/services/students";

export function useGetAllStudents() {
  return useQuery({
    queryKey: ["students-all"],
    queryFn: () => getAllStudents(),
    retry: 3,
  });
}

export function useUploadStudentsByBatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UploadStudentsPayload[]) => uploadStudentsByBatch(payload),
    onSuccess: () => {
      // eslint-disable-next-line no-console
      console.log("UploadStudentsByBatchSuccess!");
      queryClient.invalidateQueries({ queryKey: ["students-all"] });
    },
    onError: error => console.error("UploadStudentsByBatchError: ", error),
  });
}

export function useUpdateStudentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { studentId: string; data: Partial<{ base64: string; fullName: string; email: string; phoneNumber: string; status: string; groupId: string }> }) =>
      updateStudent(payload.studentId, payload.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students-all"] });
      // eslint-disable-next-line no-console
      console.log("UpdateStudentSuccess!");
    },
    onError: error => console.error("UpdateStudentError: ", error),
  });
}
