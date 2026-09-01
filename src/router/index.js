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
  ],
});

export default router;
