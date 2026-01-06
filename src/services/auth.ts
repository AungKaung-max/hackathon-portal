import { Envs } from "@/config/envs";
import { authApiClient } from "@/libs/axios/auth-api-client";

export async function requestToken() {
  // Make body with client_id and client_secret as x-www-form-urlencoded
  const formData = new URLSearchParams();
  formData.append("client_id", Envs.VITE_CLIENT_ID);
  formData.append("client_secret", Envs.VITE_CLIENT_SECRET);
  formData.append("grant_type", "client_credentials");

  const response = await authApiClient.post("v1.0/oauth2/token", formData);
  return response.data;
}
