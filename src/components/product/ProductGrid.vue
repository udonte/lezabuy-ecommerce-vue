<script setup>
import { onMounted, ref } from "vue";
import ProductCard from "./ProductCard.vue";
import ProductSkeleton from "./ProductSkeleton.vue";
import { useProductStore } from "@/stores/product";
import { watch } from "vue";
import QuickViewModal from "./QuickViewModal.vue";
import CompareDrawer from "./CompareDrawer.vue";
import CartDrawer from "./CartDrawer.vue";

const store = useProductStore();

const activeTab = ref("new");
const setActiveTab = (tab) => {
  activeTab.value = tab;
};

onMounted(() => {
  store.fetchProducts(activeTab.value);
});

watch(activeTab, (newTab) => {
  store.fetchProducts(newTab);
});
</script>

<template>
  <section class="max-w-7xl mx-auto px-4 py-20">
    <div class="flex items-center justify-center gap-8 mb-16">
      <button
        @click="setActiveTab('new')"
        class="text-gray-700 text-5xl cursor-pointer hover:text-gray-300 transition-colors duration-300"
        :class="activeTab === 'new' ? 'text-gray-700' : 'text-gray-300'"
      >
        New
      </button>
      <button
        @click="setActiveTab('popular')"
        class="text-gray-700 text-5xl cursor-pointer hover:text-gray-300 transition-colors duration-300"
        :class="activeTab === 'popular' ? 'text-gray-700' : 'text-gray-300'"
      >
        Popular
      </button>
      <button
        @click="setActiveTab('sale')"
        class="text-gray-700 text-5xl cursor-pointer hover:text-gray-300 transition-colors duration-300"
        :class="activeTab === 'sale' ? 'text-gray-700' : 'text-gray-300'"
      >
        Sale
      </button>
    </div>
    <!-- render products based on tab clicked -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <template v-if="store.loading">
        <ProductSkeleton v-for="n in 6" :key="n" />
      </template>

      <ProductCard
        v-else
        v-for="product in store.getProducts"
        :key="product.id"
        :product="product"
      />
    </div>
    <QuickViewModal />
    <CompareDrawer />
    <CartDrawer />
  </section>
</template>
