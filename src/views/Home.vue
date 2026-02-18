<script>
import SearchDrawer from "@/components/home/SearchDrawer.vue";
import TopSlider from "@/components/home/TopSlider.vue";
import ProductGrid from "@/components/product/ProductGrid.vue";

export default {
  name: "Home",
  components: {
    TopSlider,
    ProductGrid,
    SearchDrawer,
  },
};
</script>

<template lang="">
  <div>
    <TopSlider />
    <ProductGrid />
    <SearchDrawer />
  </div>
</template>

<style lang=""></style>
