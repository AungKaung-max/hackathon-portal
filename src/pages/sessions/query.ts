import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createSession, getAllSessions, getAttendSession } from "@/services/sessions";

import type { createSessionPayload } from "./schema/create-session.schema";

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
