<!-- components/cart.vue -->
<script setup>
import { useCartStore } from "@/stores/cart";
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";
import { onMounted } from "vue";
import { toast } from "vue3-toastify";

const uiStore = useUIStore();
const cartStore = useCartStore();
const closeSidebar = () => {
  uiStore.closeCart();
};

onMounted(() => {
  cartStore.fetchCartItems();
});

const handleViewCart = () => {
  uiStore.closeCart();
  window.location.href = "/cart";
};

const handleDeleteItem = (id) => {
  cartStore.deleteCartItem(id);
};
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="uiStore.cartOpen"
        class="fixed top-0 right-0 z-50 h-full w-96 bg-white shadow-xl p-4"
      >
        <!-- Header -->
        <div
          class="flex items-center justify-between border-b border-gray-200 py-2"
        >
          <h2 class="text-xl">Cart</h2>
          <button @click="closeSidebar" class="p-1 hover:bg-gray-100 rounded">
            <Icon icon="mdi:close" class="text-2xl" />
          </button>
        </div>

        <!-- cart List -->
        <div class="py-4">
          <div class="overflow-y-auto h-75 hide-scrollbar">
            <div
              v-for="cartItem in cartStore.getCartItems"
              :key="cartItem.id"
              class="flex items-start gap-4 py-4 border-b border-gray-200"
            >
              <img
                :src="cartItem?.image"
                :alt="cartItem?.name"
                class="w-20 h-24 object-cover text-xs"
              />
              <div class="flex-1">
                <h3 class="">
                  {{
                    cartItem?.name.length > 40
                      ? cartItem.name.slice(0, 25 + "...")
                      : cartItem?.name
                  }}
                </h3>
                <p class="">
                  <span class="text-gray-400 text-xs"
                    >{{ cartItem?.quantity }} x
                  </span>
                  <span class="font-medium text-sm"
                    >${{ cartItem?.price }}</span
                  >
                </p>
              </div>
              <button
                class="p-1 text-gray-500 hover:text-red-500 cursor-pointer"
                @click="handleDeleteItem(cartItem.id)"
              >
                <Icon icon="mdi:close" class="text-sm" />
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div
            v-if="cartStore.cartItems.length === 0"
            class="text-center py-8 text-gray-500"
          >
            No products in cart. Start adding some!
          </div>

          <div
            class="flex items-center justify-between font-medium border-y py-2 border-gray-200"
          >
            <p class="">Total:</p>
            <p class="text-lg">$197.00 USD</p>
          </div>

          <!-- terms and conditions -->
          <div class="mb-2 py-2 flex items-center">
            <input
              type="checkbox"
              id="terms"
              v-model="uiStore.isAcceptedTerms"
              class="mr-2 leading-tight"
            />
            <label for="terms" class="text-sm text-gray-600">
              I agree to the terms and conditions
            </label>
          </div>
          <div class="mb-2 space-y-2">
            <button
              :disabled="!uiStore.isAcceptedTerms"
              class="w-full bg-[#E5717F] text-white py-2 px-6 hover:bg-[#F4E4A3]/90 transition cursor-pointer disabled:opacity-50"
            >
              CHECKOUT
            </button>
            <button
              @click="handleViewCart"
              class="w-full bg-[#333333] text-white py-2 px-6 cursor-pointer hover:bg-gray-800 transition"
            >
              VIEW CART
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
