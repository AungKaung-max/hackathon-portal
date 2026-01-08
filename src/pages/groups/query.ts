import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createGroup, getAllGroups, getGroupById } from "@/services/groups";

export function useGetAllGroups() {
  return useQuery({
    queryKey: ["groups-all"],
    queryFn: getAllGroups,
    retry: 3,
  });
}

export function useGetGroupById(groupId: string) {
  return useQuery({
    queryKey: ["groups-id", groupId],
    queryFn: () => getGroupById(groupId),
    retry: 3,
  });
}

export function useCreateGroupMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => createGroup({ name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["groups-all"] });
      // eslint-disable-next-line no-console
      console.log("CreateGroupSuccess!");
    },
    onError: error => console.error("CreateGroupError: ", error),
  });
}
