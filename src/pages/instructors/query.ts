import { useQuery } from "@tanstack/react-query";

import { getAllInstructors } from "@/services/instructors";

export function useGetAllInstructors() {
  return useQuery({
    queryKey: ["instructors-all"],
    queryFn: () => getAllInstructors(),
    retry: 3,
  });
}
