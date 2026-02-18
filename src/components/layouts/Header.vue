<script setup>
import { ref } from "vue";
import { Icon } from "@iconify/vue";
import MobileNav from "./MobileNav.vue";
import { navigation } from "@/constants/navigation";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useUIStore } from "@/stores/ui";
import { useAuthStore } from "@/stores/auth";
import CartDrawer from "../product/CartDrawer.vue";
import SearchDrawer from "../home/SearchDrawer.vue";
import { useRoute } from "vue-router";
const cart = useCartStore();
const auth = useAuthStore();
const route = useRoute();
const wishlist = useWishlistStore();
const ui = useUIStore();
const active = ref(null);
const mobileOpen = ref(false);
const cartStore = useCartStore();
const openSearchModal = () => {
  console.log("Opening search modal");
  ui.openSearchModal();
};
</script>

<template>
  <header class="border-b border-gray-200 fixed w-full bg-white z-50">
    <nav class="mx-auto max-w-7xl px-6 py-5">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="text-3xl tracking-widest font-medium">
          LEZABUY
        </RouterLink>

        <!-- Desktop Nav -->
        <ul class="hidden md:flex items-center gap-8 relative">
          <li
            v-for="item in navigation"
            :key="item.label"
            class="relative"
            @mouseenter="item.children && (active = item.label)"
            @mouseleave="active = null"
          >
            <!-- Nav link -->
            <RouterLink
              :to="item.to || '#'"
              class="relative pt-2 text-gray-500 hover:text-black"
            >
              <span class="flex items-center justify-center gap-1">
                {{ item.label }}
                <Icon
                  icon="mdi:chevron-down"
                  class="text-lg text-gray-200 transition"
                />
              </span>

              <span
                v-if="item.badge"
                class="absolute bottom-5 left-2 rounded bg-teal-400/40 px-1 py-0.5 text-xs text-white"
              >
                {{ item.badge }}
              </span>

              <!-- underline -->
              <span
                class="absolute left-0 -bottom-1 h-0.5 w-full bg-black origin-left"
                :class="active === item.label ? 'scale-x-100' : 'scale-x-0'"
                style="transition: transform 250ms cubic-bezier(0.4, 0, 0.2, 1)"
              />
            </RouterLink>

            <!-- DROPDOWN -->
            <div
              v-if="item.children && active === item.label"
              class="absolute left-0 top-full z-50 pt-6 w-full shadow-2xl"
              @mouseenter="active = item.label"
              @mouseleave="active = null"
            >
              <!-- Mega -->
              <div
                v-if="item.mega"
                class="grid grid-cols-4 gap-10 bg-white p-8 drop-shadow-2xl rounded min-w-250 absolute right-1/2 transform translate-x-1/2"
              >
                <div v-for="group in item.children" :key="group.title">
                  <ul
                    class="space-y-2 border-r border-gray-100 pb-4 h-50 w-100"
                  >
                    <li class="font-medium">{{ group.title }}</li>
                    <li v-for="link in group.links" :key="link.label">
                      <RouterLink
                        :to="link.to"
                        class="text-gray-500 hover:text-black"
                      >
                        {{ link.label }}
                        <span
                          v-if="link.badge"
                          class="ml-2 text-xs rounded bg-red-500 px-1.5 text-white"
                        >
                          {{ link.badge }}
                        </span>
                      </RouterLink>
                    </li>
                    <div class="bg-gray-200 w-2 h-sj"></div>
                  </ul>
                </div>
              </div>

              <!-- Simple dropdown -->
              <div v-else class="rounded bg-white shadow-lg py-4 w-48">
                <RouterLink
                  v-for="child in item.children"
                  :key="child.label"
                  :to="child.to"
                  class="block px-4 py-2 hover:bg-gray-100"
                >
                  {{ child.label }}
                </RouterLink>
              </div>
            </div>
          </li>
        </ul>

        <!-- Icons -->
        <div class="flex items-center gap-5">
          <Icon
            icon="mdi:magnify"
            class="text-2xl text-gray-600 hover:text-black cursor-pointer transition"
            @click="openSearchModal"
          />
          <RouterLink :to="auth.isAuthenticated ? '/account' : '/login'">
            <Icon
              icon="mdi:account"
              class="text-2xl text-gray-600 hover:text-black cursor-pointer transition"
            />
          </RouterLink>

          <RouterLink to="/wishlist">
            <Icon icon="mdi:heart-outline" class="relative">
              <span
                v-if="wishlist.items.length"
                class="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {{ wishlist.items.length }}
              </span>
            </Icon>
          </RouterLink>

          <Icon
            icon="mdi:cart-outline"
            @click="ui.openCart"
            v-if="route.name !== 'cart'"
            class="relative cursor-pointer"
          >
            <span
              v-if="cartStore.cartItems.length"
              class="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartStore.cartItems.length }}
            </span>
          </Icon>
          <Icon
            icon="mdi:menu"
            class="icon md:hidden"
            @click="mobileOpen = true"
          />
        </div>
      </div>
    </nav>
    <CartDrawer />
    <MobileNav :open="mobileOpen" @close="mobileOpen = false" />
    <SearchDrawer />
  </header>
</template>
