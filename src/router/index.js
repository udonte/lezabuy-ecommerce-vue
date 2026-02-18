import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "@/components/layouts/MainLayout.vue";
import { useAuthStore } from "@/stores/auth";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", name: "home", component: () => import("@/views/Home.vue") },
      {
        path: "shop",
        name: "shop",
        component: () => import("@/views/Shop.vue"),
      },
      {
        path: "shop/:categorySlug",
        name: "category",
        component: () => import("@/views/Category.vue"),
      },
      {
        path: "product/:slug",
        name: "product",
        component: () => import("@/views/Product.vue"),
      },
      {
        path: "blog",
        name: "blog",
        component: () => import("@/views/Blog.vue"),
      },
      {
        path: "search",
        name: "search",
        component: () => import("@/views/Search.vue"),
      },

      //  AUTH PAGES
      {
        path: "login",
        name: "login",
        component: () => import("@/views/Login.vue"),
        meta: { guestOnly: true },
      },
      {
        path: "signup",
        name: "signup",
        component: () => import("@/views/Signup.vue"),
        meta: { guestOnly: true },
      },

      //  PROTECTED
      {
        path: "cart",
        name: "cart",
        component: () => import("@/views/Cart.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "wishlist",
        name: "wishlist",
        component: () => import("@/views/Wishlist.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "/account",
        name: "account",
        component: () => import("@/views/Account.vue"),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: "/checkout",
    name: "checkout",
    component: () => import("@/views/Checkout.vue"),
    meta: { requiresAuth: true },
  },

  { path: "/:pathMatch(.*)*", component: () => import("@/views/NotFound.vue") },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

/* GLOBAL GUARD */
router.beforeEach((to, from, next) => {
  const authenticated = useAuthStore().isAuthenticated;

  if (to.meta.requiresAuth && !authenticated) {
    next({ name: "login" });
    return;
  }

  if (to.meta.requiresGuest && authenticated) {
    next({ name: "cart" });
    return;
  }

  next();
});

export default router;
