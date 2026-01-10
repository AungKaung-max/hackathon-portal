import {  useQuery  } from "@tanstack/react-query";
import { getAllInformations } from "@/services/dashboard";

export function useGetAllInformations() {
  return useQuery({
    queryKey: ["all-information"],
    queryFn: getAllInformations,
    retry: 3,
  });
}

