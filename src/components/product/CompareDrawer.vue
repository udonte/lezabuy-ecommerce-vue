<!-- components/CompareSidebar.vue -->
<script setup>
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";

const uiStore = useUIStore();

const closeSidebar = () => {
  uiStore.closeCompareSidebar();
};

const removeProduct = (productId) => {
  uiStore.removeFromCompare(productId);
  if (uiStore.compareItems.length === 0) {
    closeSidebar();
  }
};

// Handle click outside
const handleBackdropClick = (e) => {
  if (e.target === e.currentTarget) {
    closeModal();
  }
};
</script>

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
        v-if="uiStore.compareSidebarOpen"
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
            v-if="uiStore.compareSidebarOpen"
            class="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            <!-- Header -->
            <div class="flex items-center justify-between p-4 border-b">
              <h2 class="text-lg font-bold">
                Compare Products ({{ uiStore.compareCount }}/4)
              </h2>
              <button
                @click="closeSidebar"
                class="p-1 hover:bg-gray-100 rounded"
              >
                <Icon icon="mdi:close" class="text-xl" />
              </button>
            </div>

            <!-- Compare List -->
            <div class="p-4">
              <div
                v-for="product in uiStore.compareItems"
                :key="product.id"
                class="flex items-center gap-4 mb-4 p-2 border rounded"
              >
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-16 h-16 object-cover"
                />
                <div class="flex-1">
                  <h3 class="font-medium">{{ product.name }}</h3>
                  <p class="text-red-500">${{ product.price }}</p>
                </div>
                <button
                  @click="removeProduct(product.id)"
                  class="p-1 hover:bg-gray-100 rounded"
                >
                  <Icon icon="mdi:close" class="text-lg" />
                </button>
              </div>

              <!-- Empty State -->
              <div
                v-if="uiStore.compareItems.length === 0"
                class="text-center py-8 text-gray-500"
              >
                No products to compare
              </div>

              <!-- Compare Button -->
              <button
                v-if="uiStore.compareItems.length >= 2"
                class="w-full mt-4 bg-gray-900 text-white py-3 px-6 hover:bg-gray-800 transition"
              >
                Compare Now
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
