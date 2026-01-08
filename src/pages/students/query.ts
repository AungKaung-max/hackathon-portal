import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { getAllStudents, uploadStudentsByBatch } from "@/services/students";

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
