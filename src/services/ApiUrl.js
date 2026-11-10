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

const productImageFetch = axios.create({
  baseURL: "/api",
});

const blogSubmitAPI = axios.create({
  baseURL: "/api/admin/create-blog",
});

export { api, userCreating, productPost, productImageFetch, blogSubmitAPI };

export default api;
