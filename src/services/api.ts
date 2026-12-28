import axios, {type AxiosInstance} from "axios";

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || "http://localhost:3000",
  withCredentials: true,
});

export default api;