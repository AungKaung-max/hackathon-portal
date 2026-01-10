import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { RawInstructor } from "@/pages/instructors/schema/upload-instructors.schema";

import { createInstructor, deleteInstructor, getAllInstructors, updateInstructor, uploadInstructorsByBatch } from "@/services/instructors";

export function useGetAllInstructors() {
  return useQuery({
    queryKey: ["instructors-all"],
    queryFn: () => getAllInstructors(),
    retry: 3,
  });
}

export function useUpdateInstructorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { instructorId: string; data: Partial<{ base64: string; fullName: string; position: string; description: string; phoneNumber: string; groupId: string }> }) =>
      updateInstructor(payload.instructorId, payload.data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["instructors-all"] });
      notifications.show({
        title: "Update Successful",
        message: response.result.message || "Instructor has been updated.",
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

export function useCreateInstructorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { fullName: string; position: string; description: string; phoneNumber: string; groupId: string, email: string }) =>
      createInstructor(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["instructors-all"] });
      notifications.show({
        title: "Create Successful",
        message: response.result.message || "Instructor has been created.",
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

export function useDeleteInstructorMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (instructorId: string) =>
      deleteInstructor(instructorId),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["instructors-all"] });
      notifications.show({
        title: "Delete Successful",
        message: response.result.message || "Instructor has been deleted.",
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

export function useUploadInstructorsByBatchMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: Array<RawInstructor>) =>
      uploadInstructorsByBatch(payload),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["instructors-all"] });
      notifications.show({
        title: "Upload Successful",
        message: response.resMsg || "Instructors have been uploaded successfully.",
        color: "teal",
        autoClose: 3000,
      });
    },
    onError: (error: any) => {
      notifications.show({
        title: "Upload Failed",
        message: error?.response?.data?.resMsg || "Something went wrong during upload",
        color: "red",
        autoClose: 5000,
      });
    },
  });
}
