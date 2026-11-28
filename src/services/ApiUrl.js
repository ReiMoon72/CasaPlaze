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
  baseURL: "/api/admin",
});

const blogFetching = axios.create({
  baseURL: "/api/admin",
});

const sellerPostAccount = axios.create({
  baseURL: "/api/admin",
});

const loginSeller = axios.create({
  baseURL: "/api/auth",
});

const fetchSellerAccount = axios.create({
  baseURL: "/api/admin",
});

const postApplicant = axios.create({
  baseURL: "/api",
});

const fetchApplicantAccount = axios.create({
  baseURL: "/api/admin",
});

const fetchDatasApplicants = axios.create({
  baseURL: "/api/admin",
});

const productFetchs = axios.create({
  baseURL: "/api",
});

export {
  api,
  userCreating,
  productPost,
  productImageFetch,
  blogSubmitAPI,
  blogFetching,
  sellerPostAccount,
  loginSeller,
  fetchSellerAccount,
  postApplicant,
  fetchApplicantAccount,
  fetchDatasApplicants,
  productFetchs,
};

export default api;
