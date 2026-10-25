import axios from "axios";

const api = axios.create({
  baseURL: "/api/auth",
});

const userCreating = axios.create({
  baseURL: "/api",
});

const productPost = axios.create({
  baseURL: "/api",
});

export { api, userCreating, productPost };

export default api;
