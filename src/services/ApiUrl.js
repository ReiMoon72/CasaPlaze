import axios from "axios";

const api = axios.create({
  baseURL: "/api/auth",
});

const userCreating = axios.create({
  baseURL: "/api",
});

export { api, userCreating };

export default api;
