<script setup>
import CartDrawer from "@/components/product/CartDrawer.vue";
import CompareDrawer from "@/components/product/CompareDrawer.vue";
import ProductCard from "@/components/product/ProductCard.vue";
import ProductSkeleton from "@/components/product/ProductSkeleton.vue";
import QuickViewModal from "@/components/product/QuickViewModal.vue";
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useProductStore } from "@/stores/product";
import { onMounted } from "vue";

const store = useProductStore();

onMounted(() => {
  store.fetchProducts("");
});
</script>

<template>
  <div>
    <Breadcrumb />
    <section class="max-w-7xl mx-auto px-4 py-20">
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
  </div>
</template>

<style lang=""></style>
