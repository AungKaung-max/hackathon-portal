import type { CreateGroupPayload, CreateGroupResponse } from "@/pages/groups/schema/create-group.schema";
import type { Group } from "@/pages/groups/schema/get-all-groups.schema";
import type { GetGroupByIdResponse } from "@/pages/groups/schema/group-details.schema";

import { coreApiClient } from "@/libs/axios/core-api-client";

export async function getAllGroups() {
  const response = await coreApiClient.get<APIListResponse<Group>>("/groups/all");
  return response.data.result;
}

export async function getGroupById(id: string) {
  const response = await coreApiClient.post<APIDataResponse<GetGroupByIdResponse>>("/groups/get", {
    groupId: id,
  });
  return response.data.result;
}

export async function createGroup(payload: CreateGroupPayload) {
  const response = await coreApiClient.post<APIDataResponse<CreateGroupResponse>>("/groups/create", payload);
  return response.data.result;
}
