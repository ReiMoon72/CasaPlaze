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
      name: 'About',
      component: () => import("../views/About.vue")
    },
    {
      path: '/categories',
      name: "Categories",
      component: () => import("../views/Caterogies.vue")
    },
  ],
});

export default router;