<!-- components/ProductCard.vue -->
<script setup>
import { computed } from "vue";
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";
import { useRouter } from "vue-router";
import { toast } from "vue3-toastify";

import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import Loader from "../ui/Loader.vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const uiStore = useUIStore();
const router = useRouter();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();

const isInWishlist = computed(() =>
  wishlistStore.isInWishlist(props.product.id),
);

const handleWishlistToggle = () => {
  wishlistStore.toggleWishlist(props.product);
};

const handleQuickView = () => {
  uiStore.openQuickView(props.product);
};

const handleAddToCart = (productId) => {
  cartStore.addToCart({
    product_id: productId,
    quantity: 1,
  });

  toast.success(`1 item of ${props.product.name} added to cart!`);
};
</script>

<template>
  <div class="group relative">
    <div class="relative overflow-hidden h-130 bg-gray-100 cursor-pointer">
      <!-- Product Image -->
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
      />

      <!-- Action Buttons Overlay -->
      <div
        class="absolute z-10 inset-0 flex flex-col items-end justify-start gap-4 opacity-0 group-hover:opacity-100 transition-all p-4"
      >
        <!-- Wishlist Button -->

        <button
          @click="handleWishlistToggle"
          class="bg-white p-2 rounded-sm shadow hover:scale-110 transition-all cursor-pointer"
          :class="
            isInWishlist ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'
          "
        >
          <template v-if="wishlistStore.loading">
            <Loader />
          </template>
          <template v-else>
            <Icon
              :icon="isInWishlist ? 'mdi:heart' : 'mdi:heart-outline'"
              class="text-xl"
            />
          </template>
        </button>

        <!-- Quick View Button -->
        <button
          @click="handleQuickView"
          class="bg-white text-gray-500 hover:text-gray-700 p-2 rounded-sm shadow hover:scale-110 transition-all cursor-pointer"
        >
          <Icon icon="mdi:magnify" class="text-xl" />
        </button>
      </div>

      <!-- Sale Badge (optional) -->
      <div
        v-if="product.onSale"
        class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm"
      >
        Sale!
      </div>
    </div>

    <!-- Product Info -->
    <div class="mt-4">
      <!-- Product Name (hidden on hover) -->
      <p
        class="group-hover:hidden transition-all duration-500 text-lg font-medium"
      >
        {{
          product.name.length > 40
            ? product.name.slice(0, 20) + "..."
            : product.name
        }}
      </p>

      <!-- Add to Cart Button (shown on hover) -->
      <button
        @click="handleAddToCart(product.id)"
        class="hidden group-hover:block transition-all duration-500 text-red-500 text-lg font-medium cursor-pointer hover:text-red-700"
      >
        + Add to cart
      </button>

      <!-- Price -->
      <div class="mt-2 transition duration-500">
        <span v-if="product.oldPrice" class="text-gray-400 line-through mr-2">
          ${{ product.oldPrice }}
        </span>
        <span :class="product.oldPrice ? 'text-red-500' : ''">
          ${{ product.price }}
        </span>
      </div>
    </div>
  </div>
</template>
