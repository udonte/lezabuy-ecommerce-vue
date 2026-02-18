<!-- components/CompareSidebar.vue -->
<script setup>
import { useUIStore } from "@/stores/ui";
import { Icon } from "@iconify/vue";
import { useRouter } from "vue-router";

const uiStore = useUIStore();
const router = useRouter();

const closeSearchModal = () => {
  uiStore.closeSearchModal();
};

const handleSearch = () => {
  closeSearchModal();
  router.push({ name: "search" });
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
        v-if="uiStore.searchModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-24 bg-black/50"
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
            v-if="uiStore.searchModalOpen"
            class="bg-white min-w-full min-h-screen relative"
          >
            <!-- Header -->
            <div class="flex items-center justify-between mt-4 px-24">
              <h2 class="text-lg">{{}}</h2>
              <button
                @click="closeSearchModal"
                class="p-1 text-gray-400 hover:bg-gray-100 rounded cursor-pointer"
              >
                <Icon icon="mdi:close" class="text-5xl" />
              </button>
            </div>

            <!-- input -->
            <div class="p-24 relative max-w-5xl mx-auto">
              <input
                type="text"
                placeholder="Search our store"
                class="w-full border-b border-gray-300 placeholder:text-6xl placeholder:text-gray-200 text-6xl focus:outline-none focus:border-gray-500 p-2"
              />
              <button
                class="absolute right-32 top-1/2 -translate-y-1/2 cursor-pointer"
                @click="handleSearch"
              >
                <Icon
                  icon="mdi:magnify"
                  class="text-5xl text-gray-200 hover:text-gray-400 transition duration-300"
                />
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
