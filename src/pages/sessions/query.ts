import { useMutation } from "@tanstack/react-query";

import { createSession } from "@/services/sessions";

import type { createSessionPayload } from "./schema/create-session.schema";

export function useCreateSessionMutation() {
  return useMutation({
    mutationFn: (payload: createSessionPayload) => createSession(payload),
    onSuccess: () => {
      console.log("CreateSessionSuccess!");
    },
    onError: error => console.error("CreateSessionError: ", error),
  });
}
