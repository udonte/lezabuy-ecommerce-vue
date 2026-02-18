<!-- components/QuickViewModal.vue -->
<script setup>
import { useCartStore } from "@/stores/cart";
import { useCounterStore } from "@/stores/counter";
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";
import { toast } from "vue3-toastify";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const uiStore = useUIStore();
const countStore = useCounterStore();

const increment = () => {
  countStore.updateCounter("increment");
};
const decrement = () => {
  countStore.updateCounter("decrement");
};

const closeModal = () => {
  uiStore.closeQuickView();
};

// Handle click outside
const handleBackdropClick = (e) => {
  if (e.target === e.currentTarget) {
    closeModal();
  }
};
const cartStore = useCartStore();
const handleAddToCart = (product, quantity) => {
  cartStore.addToCart({
    product_id: product.id,
    quantity: quantity,
  });
  // Your cart logic here
  toast.success(`${quantity} item of ${product.name} added to cart!`);
};
</script>
vv

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="uiStore.quickViewOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        @click="handleBackdropClick"
      >
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="scale-95 opacity-0"
          enter-to-class="scale-100 opacity-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="scale-100 opacity-100"
          leave-to-class="scale-95 opacity-0"
        >
          <div
            v-if="uiStore.quickViewProduct"
            class="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            <!-- Close Button -->
            <button
              @click="closeModal"
              class="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100"
            >
              <Icon icon="mdi:close" class="text-xl" />
            </button>

            <!-- Product Details -->
            <div class="flex flex-col md:flex-row gap-2">
              <!-- Product Image -->
              <div class="md:w-1/2 p-8 bg-gray-50">
                <img
                  :src="uiStore.quickViewProduct.image"
                  :alt="uiStore.quickViewProduct.name"
                  class="w-full h-96"
                />
              </div>

              <!-- Product Info -->
              <div class="md:w-1/2 p-8">
                <h2 class="text-2xl text-gray-700 mb-4">
                  {{ uiStore.quickViewProduct.name }}
                </h2>

                <div class="mb-4">
                  <span class="font-medium text-xl">
                    ${{ uiStore.quickViewProduct.price }}
                  </span>
                  <span
                    v-if="uiStore.quickViewProduct.oldPrice"
                    class="ml-2 text-gray-400 line-through"
                  >
                    ${{ uiStore.quickViewProduct.oldPrice }}
                  </span>
                </div>

                <p class="text-gray-600 mb-6">
                  {{ uiStore.quickViewProduct.description }}
                </p>

                <!-- Action Buttons -->
                <div class="flex gap-4">
                  <!-- counter -->
                  <div class="flex items-center border rounded">
                    <button
                      @click="decrement"
                      class="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      <Icon icon="mdi:minus" class="text-lg" />
                    </button>
                    <span class="px-4">{{ countStore.count }}</span>
                    <button
                      @click="increment"
                      class="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      <Icon icon="mdi:plus" class="text-lg" />
                    </button>
                  </div>
                  <!-- add to cart -->
                  <button
                    @click="
                      handleAddToCart(
                        uiStore.quickViewProduct,
                        countStore.count,
                      )
                    "
                    class="flex-1 bg-gray-900 text-white py-3 px-6 hover:bg-gray-800 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
