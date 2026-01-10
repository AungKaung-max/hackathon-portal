import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getAllInstructors, updateInstructor } from "@/services/instructors";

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
    mutationFn: (payload: { instructorId: string; data: Partial<{ base64: string; fullName: string; position: string; description: string; groupId: string }> }) =>
      updateInstructor(payload.instructorId, payload.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["instructors-all"] });
      // eslint-disable-next-line no-console
      console.log("UpdateInstructorSuccess!");
    },
    onError: error => console.error("UpdateInstructorError: ", error),
  });
}
