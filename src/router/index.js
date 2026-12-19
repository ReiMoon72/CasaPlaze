import { createRouter, createWebHistory } from "vue-router";
import { userAuthentication } from "../store/authentication.js";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: () => import("../views/Home.vue"),
    },
    {
      path: "/about",
      name: "About",
      component: () => import("../views/About.vue"),
    },
    {
      path: "/categories",
      name: "Categories",
      component: () => import("../views/Caterogies.vue"),
    },
    {
      path: "/apply-as-seller",
      name: "ApplyAsSeller",
      component: () => import("../views/ApplyAsSeller.vue"),
    },
    {
      path: "/seller-login",
      name: "SellerLogin",
      component: () => import("../auth/LoginSeller.vue"),
      meta: { hideNavbar: true, hiddenSignIn: true, hideFooter: true },
    },
    {
      path: "/contact",
      name: "contact",
      component: () => import("../views/Contact.vue"),
    },
    {
      path: "/login",
      name: "Login",
      component: () => import("../auth/Login.vue"),
      meta: { hideNavbar: true, hiddenSignIn: true },
    },
    {
      path: "/signin",
      name: "SignIn",
      component: () => import("../auth/singin.vue"),
      meta: { hideNavbar: true, hiddenLogIn: false },
    },
    {
      path: "/apply-form",
      name: "ApplyForm",
      component: () => import("../views/SellerForm.vue"),
    },
    {
      path: "/forgot-password",
      name: "ForgotPassword",
      component: () => import("../auth/ForgetPassword.vue"),
      meta: { hideNavbar: true, hiddenLogIn: false },
    },
    {
      path: "/user",
      name: "User",
      component: () => import("../User.vue"),
      children: [
        {
          path: "/home-dashboard",
          name: "UserDashboard",
          component: () => import("../user-pages/UserHome.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/product-categories",
          name: "UserCategories",
          component: () => import("../user-pages/UserCategories.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/clothes-products",
          name: "ClothesProducts",
          component: () =>
            import("../CategoriesProductPage/ClothesProducts.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/home-appliances",
          name: "HomeApplinces",
          component: () =>
            import("../CategoriesProductPage/HomeAppliances.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/automotive",
          name: "Automotive",
          component: () => import("../CategoriesProductPage/Automotive.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/pet-supplies",
          name: "PetSupplies",
          component: () => import("../CategoriesProductPage/PetSupplies.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/toy-hobbies",
          name: "ToysHobbies",
          component: () => import("../CategoriesProductPage/ToysHobbies.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/accessories",
          name: "Accessories",
          component: () => import("../CategoriesProductPage/Accessories.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/foods-fruits",
          name: "FoodsFruits",
          component: () => import("../CategoriesProductPage/FoodsFruits.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/sports",
          name: "SportItem",
          component: () => import("../CategoriesProductPage/SportItem.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/school-supplies",
          name: "BooksSchoolSupplies",
          component: () =>
            import("../CategoriesProductPage/BooksSchoolSupplies.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            sellerNavbars: false,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/deals",
          name: "Deals",
          component: () => import("../user-pages/DealsUser.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            hiddenBottomNavbar: true,
          },
        },
        {
          path: "/blog",
          name: "Blog",
          component: () => import("../user-pages/Blog.vue"),
          meta: {
            hideNavbar: true,
            hideFooter: true,
            hiddenBottomNavbar: true,
          },
        },
      ],
    },
    {
      path: "/seller",
      name: "Seller",
      component: () => import("../Seller.vue"),
      meta: { hideNavbar: true, hideFooter: true },
      children: [
        {
          path: "/dashboard",
          name: "Dashboard",
          component: () => import("../SellerPages/SellerDashboard.vue"),
        },
        {
          path: "/products",
          name: "Products",
          component: () => import("../SellerPages/Products.vue"),
        },
        {
          path: "/store",
          name: "Store",
          component: () => import("../SellerPages/StorePage.vue"),
        },
        {
          path: "/search-result",
          name: "SearchResults",
          component: () => import("../user-pages/SearchResult.vue"),
          meta: { sellerNavbars: true },
        },
        {
          path: "/search",
          name: "Search",
          component: () => import("../user-pages/Searching.vue"),
          meta: { sellerNavbars: true },
        },
        {
          path: "/create-product",
          name: "CreateProduct",
          component: () => import("../SellerPages/CreateProduct.vue"),
          meta: { sellerNavbars: true },
          children: [
            {
              path: "/product-form",
              name: "ProductForm",
              component: () =>
                import("../SellerComponent/CreateProductForm.vue"),
            },
            {
              path: "/pricing",
              name: "Pricing",
              component: () => import("../SellerComponent/ProductPricing.vue"),
              meta: { sellerNavbars: true },
            },
          ],
        },
        {
          path: "/edit-product/:id",
          name: "EditProduct",
          component: () => import("../SellerPages/EditProduct.vue"),
          meta: { sellerNavbars: true },
        },
        {
          path: "/blog-page",
          name: "BlogPage",
          component: () => import("../views/BlogPage.vue"),
          meta: { showUserNavbar: true, sellerNavbars: true },
        },
      ],
    },
    {
      path: "/admin",
      name: "Admin",
      component: () => import("../Admin.vue"),
      meta: { hideNavbar: true, hideFooter: true },
      children: [
        {
          path: "",
          name: "AdminDashbaord",
          component: () => import("../admin-pages/AdmiDashBoard.vue"),
        },
        {
          path: "seller-pages",
          name: "SellerPage",
          component: () => import("../admin-pages/AdminSellers.vue"),
        },
        {
          path: "seller-form-creation",
          name: "SellerFormCreation",
          component: () => import("../admin-pages/SellerCreationForm.vue"),
        },
        {
          path: "blog-creation",
          name: "BlogAdminCreation",
          component: () => import("../admin-pages/AdminBlog.vue"),
        },
        {
          path: "create-blog",
          name: "CreateBlogPost",
          component: () => import("../admin-pages/BlogCreationPostAdmin.vue"),
        },
        {
          path: "blog-preview",
          name: "BlogPreview",
          component: () => import("../admin-pages/BlogPreviewPost.vue"),
        },
        {
          path: "report",
          name: "Report",
          component: () => import("../admin-pages/Reports.vue"),
        },
        {
          path: "seller-applicants",
          name: "SellerApplicants",
          component: () => import("../admin-pages/ApplicantPage.vue"),
        },
        {
          path: "applicant-preview/:id",
          name: "ApplicantPreview",
          component: () => import("../admin-pages/ApplicantPagePreview.vue"),
        },
      ],
    },
    //For route page that is not exist in the website
    {
      path: "/:pathMatch(.*)*",
      name: "NOT FOUND",
      component: () => import("../components/404.vue"),
    },
  ],
});

router.beforeEach(async (to) => {
  const authentication = userAuthentication();

  if (!authentication.user) {
    await authentication.loadUser();
  }

  const protectedRoutes = [
    "UserDashboard",
    "AdminDashboard",
    "Seller",
    "Store",
    "AdminDashbaord",
  ];
  const protectedRoute = protectedRoutes.includes(to.name);

  if (
    to.matched.some((record) => record.meta.requiresAuth) &&
    !authentication.user
  ) {
    return { name: "Login" };
  }

  return true;
});

export default router;
