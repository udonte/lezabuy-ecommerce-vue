<script setup>
import { useProductStore } from "@/stores/product";
import { onMounted } from "vue";
import ProductCard from "@/components/product/ProductCard.vue";
import ProductSkeleton from "@/components/product/ProductSkeleton.vue";
import Breadcrumb from "@/components/ui/Breadcrumb.vue";
import { useWishlistStore } from "@/stores/wishlist";
import CartDrawer from "@/components/product/CartDrawer.vue";
import QuickViewModal from "@/components/product/QuickViewModal.vue";

const store = useWishlistStore();
onMounted(() => {
  store.fetchWishlistItems();
});
</script>

<template>
  <div>
    <div class="py-16">
      <Breadcrumb />
      <div
        class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-7xl mx-auto px-6"
      >
        <template v-if="store.loading">
          <ProductSkeleton v-for="n in 6" :key="n" />
        </template>

        <ProductCard
          v-else
          v-for="product in store.getWishLists"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
    <CartDrawer />
    <QuickViewModal />
  </div>
</template>

<style lang=""></style>
