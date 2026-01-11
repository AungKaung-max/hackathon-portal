import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createSession, deleteSession, getAllSessions, getAttendSession, updateSession } from "@/services/sessions";

import type { createSessionPayload } from "./schema/create-session.schema";
import { notifications } from "@mantine/notifications";

export function useCreateSessionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: createSessionPayload) => createSession(payload),
    onSuccess: () => {
      console.log("CreateSessionSuccess!");
      queryClient.invalidateQueries({ queryKey: ["sessions-all"] });
    },
    onError: error => console.error("CreateSessionError: ", error),
  });
}

export function useGetAllSessions() {
  return useQuery({
    queryKey: ["sessions-all"],
    queryFn: () => getAllSessions(),
    retry: 3,
  });
}

export function useAttendSession() {
  return useMutation({
    mutationFn: (sessionId: string) => getAttendSession({ sessionId }),
    onSuccess: () => {
      console.log("AttendSessionSuccess!");
    },
    onError: error => console.error("AttendSessionError: ", error),
  });
}


export function useDeleteSessionMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (sessionId: string) =>
      deleteSession(sessionId),
    onSuccess: (response) => {
      console.log("DeleteSessionSuccess!");
      queryClient.invalidateQueries({ queryKey: ["sessions-all"] });
      notifications.show({
        title: "Deletion Successful",
        message: "Session has been deleted.",
        color: "teal",
        autoClose: 3000,
      });
    },
    onError: error => console.error("DeleteSessionError: ", error),
  });
}

export function useUpdateSessionMutation(){
  const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: async(payload:{sessionId: string, data: any}) =>
        updateSession(payload.sessionId, payload.data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["sessions-all"] });
        notifications.show({
          title: "Update Successful",
          message: "Session has been updated.",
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
