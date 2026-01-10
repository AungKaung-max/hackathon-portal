import { useAdminLogin } from "@/services/admin";
import { useMutation } from "@tanstack/react-query";
import type { Login } from "./schema/login.schema";

export function useAdminLoginMutation() {
  return useMutation({
    mutationFn: (payload: Login) => useAdminLogin(payload),
    onSuccess: () => {
      console.log("LoginSuccess!");
    },
    onError: (error) => console.error("LoginError: ", error),
  });
}
