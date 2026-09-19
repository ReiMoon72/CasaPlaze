import { createRouter, createWebHistory } from "vue-router";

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
    //For route page that is not exist in the website
    {
      path: "/:pathMatch(.*)*",
      name: "NOT FOUND",
      component: () => import("../components/404.vue"),
    },
  ],
});

export default router;
