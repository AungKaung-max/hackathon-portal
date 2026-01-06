import axios from "axios";

import { Envs } from "@/config/envs";

export const authApiClient = axios.create({
  baseURL: Envs.VITE_AUTH_URL,
});
