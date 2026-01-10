import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { createStudent, deleteStudent, getAllStudents, updateStudent, uploadStudentsByBatch } from "@/services/students";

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
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["students-all"] });
      notifications.show({
        title: "Update Successful",
        message: response.result.message || "Student has been updated.",
        color: "teal",
        autoClose: 3000,
      });
    },
    onError: (error: any) => {
      notifications.show({
        title: "Update Failed",
        message: error?.response?.data?.resMsg || "Something went wrong during update",
        color: "red",
        autoClose: 5000,
      });
    },
  });
}

export function useCreateStudentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { fullName: string; email: string; phoneNumber: string; status: string; groupId: string }) =>
      createStudent(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["students-all"] });
      notifications.show({
        title: "Create Successful",
        message: response.result.message || "Student has been created.",
        color: "teal",
        autoClose: 3000,
      });
    },
    onError: (error: any) => {
      notifications.show({
        title: "Create Failed",
        message: error?.response?.data?.resMsg || "Something went wrong during creation",
        color: "red",
        autoClose: 5000,
      });
    },
  });
}

export function useDeleteStudentMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (studentId: string) =>
      deleteStudent(studentId),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["students-all"] });
      notifications.show({
        title: "Delete Successful",
        message: response.result.message || "Student has been deleted.",
        color: "teal",
        autoClose: 3000,
      });
    },
    onError: (error: any) => {
      notifications.show({
        title: "Delete Failed",
        message: error?.response?.data?.resMsg || "Something went wrong during deletion",
        color: "red",
        autoClose: 5000,
      });
    },
  });
}
