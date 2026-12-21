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

const productClothes = axios.create({
  baseURL: "/api",
});

const productAppliances = axios.create({
  baseURL: "/api",
});

const productAutomotiveAPI = axios.create({
  baseURL: "/api",
});

const productPetSupplies = axios.create({
  baseURL: "/api",
});

const productToys = axios.create({
  baseURL: "/api",
});

const productAccessories = axios.create({
  baseURL: "/api",
});

const productFoodssss = axios.create({
  baseURL: "/api",
});

const productSports = axios.create({
  baseURL: "/api",
});

const productSchool = axios.create({
  baseURL: "/api",
});

const resetPassword = axios.create({
  baseURL: "/api",
});

const fetchUserBlog = axios.create({
  baseURL: "/api",
});

const addToken = (config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

productPost.interceptors.request.use(addToken);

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
  productClothes,
  productAppliances,
  productAutomotiveAPI,
  productPetSupplies,
  productToys,
  productAccessories,
  productFoodssss,
  productSports,
  productSchool,
  resetPassword,
  fetchUserBlog
};

export default api;
