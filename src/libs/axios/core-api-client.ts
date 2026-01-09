import axios from "axios";

import { Envs } from "@/config/envs";
import { requestToken } from "@/services/auth";
import { useAuthStore } from "@/stores/auth.store";

export const coreApiClient = axios.create({
  baseURL: Envs.VITE_API_URL,
});

coreApiClient.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;
  config.headers["Content-Type"] = "application/json";
  if (accessToken) {
    config.headers["access-token"] = accessToken; // <-- Use "access-token" header
    // If Authorization header is present, remove it.
    if ("Authorization" in config.headers) {
      delete config.headers.Authorization;
    }
  }
  return config;
});

coreApiClient.interceptors.response.use(
  response => response,
  async (error) => {
    const originalRequest = error.config;
<<<<<<< HEAD
    if (error.response && error.response.status === 401 || error.response.status === 400) {
=======
    if (error.response && (error.response.status === 401 || isUserDoesNotExistError(error))) {
>>>>>>> 58df88e3f077f637881e121f70999a4df50c6447
      originalRequest._retry = true;
      try {
        const data = await requestToken();
        useAuthStore.getState().setAccessToken(data.access_token);
        originalRequest.headers["access-token"] = data.access_token; // <-- Use "access-token" header
        if ("Authorization" in originalRequest.headers) {
          delete originalRequest.headers.Authorization;
        }
        return coreApiClient(originalRequest);
      }
      catch (tokenError) {
        return Promise.reject(tokenError);
      }
    }
    return Promise.reject(error);
  },
);

function isUserDoesNotExistError(error: any): boolean {
  return error.response.status === 400 && error.response.data.resCode === "405230625";
}
